import { Item } from "../model/item.model.js";
import { response } from "../utils/response.utils.js";

// CREATE ITEM
export const createItem = async (req, res) => {
  try {
    const { itemName, price, quantity, description, status } = req.body;

    const item = await Item.create({
      itemName,
      price,
      quantity,
      description,
      status,
      userId: req.user.id, 
    });

    return res.send(response(201, "Item created successfully", item));

  } catch (error) {
    return res.send(response(500, error.message));
  }
};


// GET MY ITEMS
export const getMyItems = async (req, res) => {
  try {
    const items = await Item.findAll({
      where: { userId: req.user.id },
    });

    return res.send(response(200, "Items fetched successfully", items));
  } catch (error) {
    return res.send(response(500, error.message));
  }
};


// UPDATE ITEM
export const updateItem = async (req, res) => {
  try {
    const { id } = req.params;

    const item = await Item.findByPk(id);

    if (!item) {
      return res.send(response(404, "Item not found"));
    }

    if (item.userId !== req.user.id) {
      return res.send(response(403, "Not authorized"));
    }

    await item.update(req.body);

    return res.send(response(200, "Item updated", item));

  } catch (error) {
    return res.send(response(500, error.message));
  }
};


// DELETE ITEM
export const deleteItem = async (req, res) => {
  try {
    const { id } = req.params;

    const item = await Item.findByPk(id);

    if (!item) {
      return res.send(response(404, "Item not found"));
    }

    if (item.userId !== req.user.id) {
      return res.send(response(403, "Not authorized"));
    }

    await item.destroy();

    return res.send(response(200, "Item deleted"));

  } catch (error) {
    return res.send(response(500, error.message));
  }
};
