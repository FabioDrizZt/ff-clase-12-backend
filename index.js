const express = require('express')
const path = require('path')
const app = express()
process.loadEnvFile()
const port = process.env.PORT || 3000

// Variables para utilizar en los datos
const personajes = require('./data/characters.json')
// Variables para utilizar en las plantillas
const data = {
  title: 'Fundaes',
  message: 'Este es el mensaje',
  products: [
    {
      id: 1,
      name: 'Producto 1',
      price: 10,
      description: 'Descripción del producto 1'
    },
    {
      id: 2,
      name: 'Producto 2',
      price: 20,
      description: 'Descripción del producto 2'
    },
    {
      id: 3,
      name: 'Producto 3',
      price: 30,
      description: 'Descripción del producto 3'
    }
  ]
}

// Middleware para utilizar .ejs con htmls
app.set('views', path.join(__dirname, 'public', 'views'))
app.engine('html', require('ejs').__express)
app.set('view engine', 'html')

// Middleware para utilizar views
app.use(express.static('public'))

app.get('/hello', (req, res) => {
  res.render('index', data)
})

app.get('/personajes', (req, res) => {
  res.render('grid', { title: 'Personajes de Rick y Morty', personajes })
})

app.listen(port, () => {
  console.log(`http://localhost:${port}`)
})
