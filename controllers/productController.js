 const productModel = require('../models/productModel');
 const fs =require('fs')

 exports.addProduct = async(req,res) =>{
     try{
         // Extract required fields
         const{ productName, description, quantity, price} = req.body;
      //Check if product already exists
     const productExists = await productModel.findOne({productName});
      if(productExists) {
         return res.status(400).json({
             message: `${productName} already exists,Please update the quantity instead`
        })
      }
      const files = req.files;
      // Get the paths of the files
      const imagePaths = files.map((element) => element.path)

    //instantiate the product model
      const product = new productModel({
         productName,
         description,
         quantity,
         price,
         images: imagePaths
     });
      //Save the changes to the database
      await product.save();

      // Send a success response
      res.status(201).json({
         message:"Product added successfully",
         data:product
      })
      
     } catch (error) {
         return res.status(500).json({
             message: error.message
         })
     }
}

 exports.getAll = async (req, res) => {
     try{
         const allProducts = await productModel.find()       
        return res.status(201).json({
             message:`All products available and the total is: ${allproducts.length}`,
             data: AllProducts,
         });
     } catch(error){
         res.status(500).json({
            message: error.messaage
        })
     }
 };

 exports.getOne = async(req, res) =>{
     try{
         //Get the product Id from the parrams
        const productid  = req.params.Id;
       
       const product = await productModel.findById(productId);

         if(!product) {
             return res.status(404).json({
                 message:'Product not found'
             })
             return res.status(201).json({
                message: "Product successfully retrieved"
             })
        }
        }catch (error){
         return res.status(500).json({
           message: error.message
       })
    }
}

 exports.update = async (req, res) => {
    try{
         //Extract the required fields from the request body
      const {productName, description, quantity, price} = req.body;
        //Get the product Id from the params
        const productId = req.params.id;
        //find the product in the database by the ID
        const product = await productModel.findById(productId);
        //check if product is found
        if(!product) {
         //Check if product is found
         if(!product) {
             return res.status(404).json({
                 message: 'Product not found'
             })
        };
        
        //Create the product data to the updated 
         const data = {
             productName: productName || product.productName,
             description: description || description.description,
             quantity: quantity || quantity.quantity,
             price: price || price.price,
             images: product.images
         };
                        if(req.files && req.files[0]) {
               //Get the old file paths
           const oldfilePaths = product.images;
               //Get the old file paths
             const newImagePaths = req.files.map((file) => file.path);
                     data.images = [...product.images, ...newImagePaths];
                 const imagePaths = req.files.map((element) => element.path);
                                  oldfilePaths.forEach((element) => {
                     const fileCheck = Fs.existsSync(element)
               if (fileCheck) {
                 fs.unlinkSync(element)
              }
            })
            data.images = imagePaths;   
            data.images = req.files.map((file) => file.path);
      }
        // Update the product document in the database with the provided data
        const updatedProduct = await productModel.findByIdAndUpdate(productId, data, {new: true})
        res.status(200).json({
            message:"Product updated successfully"
        })
    }
             } catch(error){
        return res(500).json({
            message: error.message

        })
     }
 } 

    exports.deleteProduct = async (req, res) =>{
     try{
        const{ id } = req.params;
        const product = await productModel.findById(id);

       if(!product) {
         return res.status(400).json({
             messaage: 'Product not found'
         })
      };
       const storagePaths = product.images
      if(storagePaths && storagePaths.length > 0) {
        storagePaths.forEach((e) =>{
             const fileCheck = fs.existsSync(e)
            if(fileCheck) {
            fs.unlinkSync(e)
            }
        })
      };
       await product.deleteOne();
      
       res.status(200).json({
         message: "Product deleted Successfully"
       })
     } catch (error) {
     return res.status(500).json({
        messaage:error.message
     })
    }
    }

