const removeBtn = document.querySelectorAll('.remove')
const btn = document.querySelectorAll('.btn')
const theme = document.querySelector('.theme')
const activeBtn = document.querySelector('.active')
const allBtn = document.querySelector('.all')
const inactiveBtn = document.querySelector('.inactive')
const extensions = document.querySelectorAll('.ext')
const filterBtn = document.querySelectorAll('.filter');
const header = document.querySelector('.header')
const logo = document.querySelector('.logo-img')

theme.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode')

    if (document.body.classList.contains('dark-mode')) {
        theme.src = 'images/icon-sun.svg'

        extensions.forEach((ext) => {
            ext.style.boxShadow = 'none'
            ext.classList.add('ext-border')
        })

        header.style.boxShadow = 'none'

        logo.classList.add('invert')
    }
    else {
        theme.src = 'images/icon-moon.svg'

        extensions.forEach((ext) => {
            ext.style.boxShadow = ''
            ext.classList.remove('ext-border')
        })

        header.style.boxShadow = ''

        logo.classList.remove('invert')
    }
})


removeBtn.forEach((remove) => {
    remove.addEventListener('click', () => {
        const container = remove.closest('.ext')
        if (container) {
            container.remove()
        }
    })
})


btn.forEach((btn) => {
    btn.addEventListener('click', () => {
        btn.classList.toggle('red')

        const round = btn.querySelector('.round')
        round.classList.toggle('round-active')

        const ext = btn.closest('.ext')
        if (ext) {
            ext.classList.toggle('active-ext')
        }
    })
})


allBtn.addEventListener('click', () => {
    extensions.forEach((ext) => {
        ext.style.display = 'block'
    })
})

activeBtn.addEventListener('click', () => {
    extensions.forEach((ext) => {
        if (ext.classList.contains('active-ext')) {
            ext.style.display = 'block';
        }
        else {
            ext.style.display = 'none';
        }
    })
})

inactiveBtn.addEventListener('click', () => {
    extensions.forEach((ext) => {
        if (!ext.classList.contains('active-ext')) {
            ext.style.display = 'block'
        } else {
            ext.style.display = 'none'
        }
    })
})


filterBtn.forEach((btn) => {
    btn.addEventListener('click', () => {

        filterBtn.forEach((b) => b.classList.remove('active-btn-color'));

        btn.classList.add('active-btn-color')
    })
})