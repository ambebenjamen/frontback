const post = require("../model/post.model");

// Create a new blog post
const find = async (req, res, next) => {
  try {

      console.log("Fetching all posts...");
      const posts = await post.find();
      console.log(posts);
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

// Get a blog post by ID

const findById = async (req, res, next) => {
  try {
    const postId = req.params.id;
    const Post = await post.findById(postId);
    if (!Post) {
      return res.json({
        error: true,
        status_code: 404,
        message: "Post not found",
      });
    }
    return res.json({
      error: false,
      status_code: 200,
      message: "Post retrieved successfully",
      data: Post,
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
  find,
  findById,
};
