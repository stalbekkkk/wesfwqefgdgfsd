// createElement - жаны элемент ачат
// append - элементти по очередно\ылдыйына чыгарат
// prepend - башына чыгарат


let divH = document.createElement('div')
divH.className = 'block'
document.body.append(divH)


let imgH = document.createElement('img')
imgH.src='https://th.bing.com/th/id/OIP.SsVkfFpYfo2UMJ7_RwY6nAHaJQ?w=140&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1'
divH.append(imgH)

let h1H = document.createElement('h1')

h1H.innerText='Halley Philips'
divH.append(h1H)

let h2H = document.createElement('p')

h2H.innerText='Graphyk Designer'
divH.append(h2H)

let butH = document.createElement('button')
butH.id = 'butHt'
butH.innerText = 'Massange'
divH.append(butH)