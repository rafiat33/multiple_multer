const express = require('express');
require('./config/database')
//const PORT =5678
 const PORT = process.env.PORT|| 5678
const productRouter = require('./routes/productRouter')

const app =express()
app.use(express.json())
app.use(productRouter)

// app.listen(PORT, ()=>{
//     console.log(`Server is running on PORT ${PORT}`);
// })

app.listen(PORT, () => {
    console.log(`Server is running on PORT: ${PORT}`)
})
// const ext =`IMG_${Date.now()}.jpeg`
// //const ext = Date.now();
// console.log(ext);

