import './index.css'

const typeStyles = {
  desktop: [
    ['H1. Headline', 'Semi Bold', 50, 60],
    ['H2. Headline', 'Semi Bold', 32, 39],
    ['H3. Headline', 'Bold', 30, 36],
    ['H4. Headline', 'Bold', 22, 27],

    ['MT1. Main text', 'Regular', 18, 22],

    ['C1. CAPTION', 'Regular', 20, 23],
    ['C2. CAPTION', 'Regular', 12, 14],
    ['C3. Caption', 'Regular', 14, 17],

    ['B1. Button', 'Bold', 14, 17],
    ['B2. Button', 'Regular', 14, 17],

    ['L1. Link', 'Bold', 14, 17],

    ['CH1. Chips', 'Regular', 14, 17]
  ],

  mobile: [
    ['H1. Headline', 'Semi Bold', 32, 39],
    ['H2. Headline', 'Semi Bold', 24, 29],
    ['H3. Headline', 'Bold', 30, 36],
    ['H4. Headline', 'Bold', 18, 22],

    ['MT1. Main text', 'Regular', 16, 19],

    ['C1. CAPTION', 'Regular', 14, 17],
    ['C2. CAPTION', 'Regular', 12, 15],
    ['C3. Caption', 'Regular', 9, 11],

    ['B1. Button', 'Bold', 12, 15],

    ['L1. Link', 'Bold', 12, 15],

    ['CH1. Chips', 'Regular', 12, 15]
  ],

  tablet: [
    ['H1. Headline', 'Semi Bold', 40, 48],
    ['H2. Headline', 'Semi Bold', 28, 34],
    ['H3. Headline', 'Bold', 26, 31],
    ['H4. Headline', 'Bold', 20, 24],

    ['MT1. Main text', 'Regular', 17, 24],

    ['C1. CAPTION', 'Regular', 16, 20],
    ['C2. CAPTION', 'Regular', 12, 16],
    ['C3. Caption', 'Regular', 13, 16],

    ['B1. Button', 'Bold', 14, 18],
    ['B2. Button', 'Regular', 14, 18],

    ['L1. Link', 'Bold', 14, 18],

    ['CH1. Chips', 'Regular', 14, 18]
  ]
}

const fontWeights = {
  Regular: 400,
  'Semi Bold': 600,
  Bold: 700
}

const groupSeparators = {
  desktop: [3, 4, 7, 9, 10, 11],
  mobile: [3, 4, 7, 8, 9, 10],
  tablet: [3, 4, 7, 9, 10, 11]
}

function createTypographyTable(mode, styles) {
  const tableBody = document.getElementById(`type-${mode}`)

  if (!tableBody) {
    return
  }

  const separators = new Set(groupSeparators[mode])

  styles.forEach(([name, weight, size, line], index) => {
    const row = document.createElement('tr')

    if (separators.has(index)) {
      row.classList.add('group-end')
    }

    const values = [name, weight, size, line, 0]

    values.forEach((value, column) => {
      const cell = document.createElement('td')

      cell.textContent = value

      if (column === 0) {
        cell.classList.add('type-sample')

        cell.style.setProperty('--type-size', `${size}px`)
        cell.style.setProperty('--type-line', `${line}px`)
        cell.style.setProperty('--type-weight', fontWeights[weight])
      }

      row.appendChild(cell)
    })

    tableBody.appendChild(row)
  })
}

document.addEventListener('DOMContentLoaded', () => {
  Object.entries(typeStyles).forEach(([mode, styles]) => {
    createTypographyTable(mode, styles)
  })
})
