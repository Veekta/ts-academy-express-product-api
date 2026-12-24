export function createProductController(productService) {
  async function getProducts(req, res) {
    const products = await productService.getProducts();

    return res.status(200).json(products);
  }

  async function createProduct(req, res) {
    const product = await productService.createProduct(req.body);

    return res.status(201).json(product);
  }

  async function getProductById(req, res) {
    const { id } = req.params;

    const product = await productService.getProductById(id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    return res.status(200).json(product);
  }

  async function updateProduct(req, res) {
    const { id } = req.params;

    const product = await productService.updateProduct(id, req.body);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    return res.status(200).json(product);
  }

  async function deleteProduct(req, res) {
    const { id } = req.params;

    const product = await productService.deleteProduct(id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    return res.status(204).send();
  }

  return {
    getProducts,
    createProduct,
    getProductById,
    updateProduct,
    deleteProduct,
  };
}
