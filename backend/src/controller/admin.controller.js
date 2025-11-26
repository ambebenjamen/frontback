const post = require("../model/post.model");

const create = async (req, res, next) => {
  try {
    const authUser = req.auth;
    const data = req.body;
    await post.create({
      ...data,
      user: authUser._id,
    });

    return res.json({
      error: false,
      status_code: 200,
      message: "Post created successfully",
      data: post,
    });
  } catch (error) {
    return res.json({
      error: true,
      status_code: 500,
      message: "An error occurred while creating the post",
    });
  }
};

const update = async (req, res, next) => {
  try {
    const authUser = req.auth;
    const { id } = req.params;
    const data = req.body;
    await post.findByIdAndUpdate(id, data);
    return res.json({
      error: false,
      status_code: 200,
      message: "Post updated successfully",
    });
  } catch (error) {
    return res.json({
      error: true,
      status_code: 500,
      message: "An error occurred while updating the post",
    });
  }
};

const remove = async (req, res, next) => {
  try {
    const authUser = req.auth;
    const { id } = req.params;
    await post.findByIdAndDelete(id);
    return res.json({
      error: false,
      status_code: 200,
      message: "Post deleted successfully",
    });
  } catch (error) {
    return res.json({
      error: true,
      status_code: 500,
      message: "An error occurred while deleting the post",
    });
  }
};

// Create a new blog post
const find = async (req, res, next) => {
  try {
    const posts = await post.find();
    return res.json({
      error: false,
      statuse_code: 200,
      message: "Posts retrieved successfully",
      data: posts,
    });
  } catch (error) {
    return res.json({
      error: true,
      status_code: 500,
      message: "An error occurred while retrieving posts",
    });
  }
};

const findById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const postData = await post.findById(id);
    return res.json({
      error: false,
        status_code: 200,
        message: "Post retrieved successfully",
        data: postData,
    });
    } catch (error) {
    return res.json({
      error: true,
      status_code: 500, 
        message: "An error occurred while retrieving the post",
    });
    }
};

module.exports = {
    create,
    update,
    remove,
    find,
    findById,
};
