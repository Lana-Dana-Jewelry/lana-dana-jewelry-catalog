const fs = require('fs')

async function sync() {
	const API_URL = process.env.YANDEX_API_URL

	if (!API_URL) {
		console.error('Ошибка: Переменная YANDEX_API_URL не задана в Secrets!')
		process.exit(1)
	}

	try {
		console.log('Запрос данных из Yandex Cloud...')

		const res = await fetch(`${API_URL}?action=getProducts`)

		if (!res.ok) {
			throw new Error(`Ошибка API: ${res.status} ${res.statusText}`)
		}

		const rawProducts = await res.json()
		if (!Array.isArray(rawProducts)) {
			throw new Error('Некорректный формат ответа API: ожидался массив')
		}

		const products = rawProducts
			.filter(
				p =>
					p &&
					typeof p === 'object' &&
					p.id &&
					p.name &&
					p.isActive !== false,
			)
			.sort((a, b) => {
				const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0
				const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0
				return timeB - timeA
			})

		fs.writeFileSync('products.json', JSON.stringify(products, null, 2))

		console.log(`Успешно! Синхронизировано товаров: ${products.length}`)
	} catch (e) {
		console.error('Синхронизация провалилась:', e)
		process.exit(1)
	}
}

sync()
