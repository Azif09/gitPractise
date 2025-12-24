import { Product } from "../model/product.model.js";
import { response } from "../utils/response.utils.js";

// CREATE PRODUCT
export const createProduct = async (req, res) => {
  try {
    const { productName, price, stock, description } = req.body;

    const product = await Product.create({
      productName,
      price,
      stock,
      description,
      userId: req.user.id, 
    });

    return res.send(response(201, "Product created successfully", product));

  } catch (error) {
    return res.send(response(500, error.message));
  }
};


// GET MY PRODUCTS
export const getMyProducts = async (req, res) => {
  try {
    const products = await Product.findAll({
      where: { userId: req.user.id },
    });

    return res.send(response(200, "Products fetched successfully", products));

  } catch (error) {
    return res.send(response(500, error.message));
  }
};


// UPDATE PRODUCT
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findByPk(id);

    if (!product) {
      return res.send(response(404, "Product not found"));
    }

    if (product.userId !== req.user.id) {
      return res.send(response(403, "Not authorized"));
    }

    await product.update(req.body);

    return res.send(response(200, "Product updated", product));

  } catch (error) {
    return res.send(response(500, error.message));
  }
};


// DELETE PRODUCT
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findByPk(id);

    if (!product) {
      return res.send(response(404, "Product not found"));
    }

    if (product.userId !== req.user.id) {
      return res.send(response(403, "Not authorized"));
    }

    await product.destroy();

    return res.send(response(200, "Product deleted"));

  } catch (error) {
    return res.send(response(500, error.message));
  }
};
