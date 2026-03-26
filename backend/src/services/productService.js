const Producto = require('../models/Producto');
const client = require('../config/redis');

class ProductService {
  async getAllProducts(nameFilter) {
    let cachedProducts = null;
    let products;

    if (client.isReady) {
      try {
        cachedProducts = await client.get('lista_productos');
      } catch (error) {
        console.warn('Redis GET fallo. Se continua sin cache:', error.message);
      }
    }

    if (cachedProducts) {
      console.log('Sirviendo productos desde cache Redis');
      products = JSON.parse(cachedProducts);
    } else {
      console.log('Consultando productos en MongoDB');
      products = await Producto.find();

      if (client.isReady) {
        try {
          await client.set('lista_productos', JSON.stringify(products), { EX: 60 });
        } catch (error) {
          console.warn('Redis SET fallo. Se continua sin cache:', error.message);
        }
      }
    }

    if (nameFilter) {
      const searchName = nameFilter.toLowerCase();
      products = products.filter((p) => p.nombre.toLowerCase().includes(searchName));
    }

    return products;
  }

  async createProduct(data) {
    const producto = new Producto(data);
    await producto.save();
    await this.clearProductCache();
    return producto;
  }

  async updateProduct(id, data) {
    const producto = await Producto.findByIdAndUpdate(id, data, { new: true });
    await this.clearProductCache();
    return producto;
  }

  async deleteProduct(id) {
    await Producto.findByIdAndDelete(id);
    await this.clearProductCache();
  }

  async clearProductCache() {
    if (!client.isReady) return;

    try {
      await client.del('lista_productos');
    } catch (error) {
      console.warn('Redis DEL fallo. Se continua sin cache:', error.message);
    }
  }
}

module.exports = new ProductService();
