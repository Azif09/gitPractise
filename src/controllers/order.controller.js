import { Order } from "../model/order.model.js";
import { response } from "../utils/response.utils.js";

// CREATE ORDER
export const createOrder = async (req, res) => {
  try {
    const { productName, quantity, price, status } = req.body;
    const userId = req.user.id;

    const order = await Order.create({
      productName,
      quantity,
      price,
      status,
      userId
    });

    return res.send(response(201, "Order created successfully", order) );

  } catch (error) {
    return res.send(response(500, error.message));
  }
};

// GET MY ORDERS
export const getMyOrders = async (req, res) => {
  try {
    const userId = req.user.id;

    const orders = await Order.findAll({ where: { userId } });

    return res.send( response(200, "Orders fetched successfully", orders)  );

  } catch (error) {
    return res.send(response(500, error.message, ));
  }
};

// UPDATE ORDER
export const updateOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const { productName, quantity, price, status } = req.body;

    const order = await Order.findByPk(id);

    if (!order) {
      return res.send(
        response(404, "Order not found", )
      );
    }

    if (order.userId !== req.user.id) {
      return res.send(
        response(403, "Not authorized", )
      );
    }

    await order.update({ productName, quantity, price, status });

    return res.send(
      response(200, "Order updated successfully", order)
    );

  } catch (error) {
    return res.send(response(500, error.message, ));
  }
};

// DELETE ORDER
export const deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await Order.findByPk(id);

    if (!order) {
      return res.send(
        response(404, "Order not found", )
      );
    }

    if (order.userId !== req.user.id) {
      return res.send(
        response(403, "Not authorized", )
      );
    }

    await order.destroy();

    return res.send(
      response(200, "Order deleted successfully", )
    );

  } catch (error) {
    return res.send(response(500, error.message, ));
  }
};
