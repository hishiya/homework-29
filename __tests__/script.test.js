const { classification, weekFn } = require('/script');


test('Повертає null для негативного числа', () => {
    expect(classification(-1)).toBe(null)
    expect(classification(0)).toBe(null)
})

test('Повертає дитинство для віку менше 25', () => {
    expect(classification(1)).toBe('Дитинство')
    expect(classification(24)).toBe('Дитинство')
})

test('Повертає молодість для віку менше 45', () => {
    expect(classification(24.01)).toBe('Молодість')
    expect(classification(44)).toBe('Молодість')
})

test('Повертає зрілість для віку менше 66', () => {
    expect(classification(44.01)).toBe('Зрілість')
    expect(classification(65)).toBe('Зрілість')
})

test('Повертає старість для віку менше 76', () => {
    expect(classification(65.01)).toBe('Старість')
    expect(classification(75)).toBe('Старість')
})

test('Повертає довголіття для віку менше 91', () => {
    expect(classification(90)).toBe('Довголіття')
})

test('Повертає рекорд для віку менше 123', () => {
    expect(classification(122)).toBe('Рекорд')
    expect(classification(90.1)).toBe('Рекорд')
})

test('Повертає null для віку більше 122', () => {
    expect(classification(122.01)).toBe(null)
    expect(classification(150)).toBe(null)
})




test('Повертає понеділок якщо цифра 1', () => {
    expect(weekFn(1)).toBe('Понеділок')
})

test('Повертає вівторок якщо цифра 2', () => {
    expect(weekFn(2)).toBe('Вівторок')
})

test('Повертає Середа якщо цифра 3', () => {
    expect(weekFn(3)).toBe('Середа')
})

test('Повертає null якщо цифра 1 < x > 7', () => {
    expect(weekFn(3.5)).toBe(null)
})




