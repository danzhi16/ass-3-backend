const Blog = require("../models/Blog");

// CREATE
exports.createBlog = async (req, res) => {
  try {
    const { title, body, author } = req.body;

    if (!title || !body) {
      return res.status(400).json({ message: "Title and body are required" });
    }

    const blog = await Blog.create({ title, body, author });
    res.status(201).json(blog);
  } catch (err) {
    console.error("createBlog error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// READ ALL
exports.getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find();
    res.status(200).json(blogs);
  } catch (err) {
    console.error("getBlogs error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// READ ONE
exports.getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }
    res.status(200).json(blog);
  } catch (err) {
    console.error("getBlogById error:", err);
    res.status(400).json({ message: "Invalid ID" });
  }
};

// UPDATE
exports.updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.status(200).json(blog);
  } catch (err) {
    console.error("updateBlog error:", err);
    res.status(400).json({ message: "Update failed" });
  }
};

// DELETE
exports.deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.status(200).json({ message: "Blog deleted successfully" });
  } catch (err) {
    console.error("deleteBlog error:", err);
    res.status(400).json({ message: "Delete failed" });
  }
};
