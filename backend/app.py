from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
from config import DB_CONFIG

app = Flask(__name__)
CORS(app)

def get_db():
    try:
        conn = mysql.connector.connect(**DB_CONFIG)
        print("✅ CONECTADO A MYSQL")
        return conn
    except Exception as e:
        print("❌ ERROR CONECTANDO:", e)
        raise e


# ─────────────────────────────────────────────
# LOGIN ADMIN
# ─────────────────────────────────────────────
@app.route("/api/login", methods=["POST"])
def login():
    try:
        data = request.json
        db = get_db()
        cursor = db.cursor(dictionary=True)
        cursor.execute(
            "SELECT * FROM admin WHERE usuario = %s AND password = %s",
            (data["usuario"], data["password"])
        )
        admin = cursor.fetchone()
        if admin:
            return jsonify({"admin": True, "mensaje": "Login correcto"})
        else:
            return jsonify({"admin": False, "mensaje": "Credenciales incorrectas"})
    except Exception as e:
        print("❌ ERROR LOGIN:", e)
        return jsonify({"error": str(e)}), 500


# ─────────────────────────────────────────────
# MENU
# ─────────────────────────────────────────────
@app.route("/api/menu", methods=["GET"])
def get_menu():
    try:
        db = get_db()
        cursor = db.cursor(dictionary=True)
        cursor.execute("SELECT * FROM menu")
        return jsonify(cursor.fetchall())
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/menu", methods=["POST"])
def add_menu():
    try:
        data = request.json
        db = get_db()
        cursor = db.cursor()
        cursor.execute(
            "INSERT INTO menu (nombre, descripcion, precio, categoria, img) VALUES (%s, %s, %s, %s, %s)",
            (data["nombre"], data["descripcion"], data["precio"], data["categoria"], data.get("img", ""))
        )
        db.commit()
        return jsonify({"mensaje": "Producto agregado"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/menu/<int:id>", methods=["PUT"])
def update_menu(id):
    try:
        data = request.json
        db = get_db()
        cursor = db.cursor()
        cursor.execute(
            "UPDATE menu SET nombre=%s, descripcion=%s, precio=%s, categoria=%s, img=%s WHERE id=%s",
            (data["nombre"], data["descripcion"], data["precio"], data["categoria"], data.get("img", ""), id)
        )
        db.commit()
        return jsonify({"mensaje": "Producto actualizado"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/menu/<int:id>", methods=["DELETE"])
def delete_menu(id):
    try:
        db = get_db()
        cursor = db.cursor()
        cursor.execute("DELETE FROM menu WHERE id = %s", (id,))
        db.commit()
        return jsonify({"mensaje": "Producto eliminado"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ─────────────────────────────────────────────
# PEDIDOS
# ─────────────────────────────────────────────
@app.route("/api/pedidos", methods=["GET"])
def get_pedidos():
    try:
        db = get_db()
        cursor = db.cursor(dictionary=True)
        cursor.execute("SELECT * FROM pedidos ORDER BY fecha DESC")
        return jsonify(cursor.fetchall())
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/pedidos", methods=["POST"])
def add_pedido():
    try:
        data = request.json
        db = get_db()
        cursor = db.cursor()
        cursor.execute("INSERT INTO pedidos (total) VALUES (%s)", (data["total"],))
        db.commit()
        return jsonify({"mensaje": "Pedido guardado"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ─────────────────────────────────────────────
# INVENTARIO
# ─────────────────────────────────────────────
@app.route("/api/inventario", methods=["GET"])
def get_inventario():
    try:
        db = get_db()
        cursor = db.cursor(dictionary=True)
        cursor.execute("SELECT * FROM inventario")
        return jsonify(cursor.fetchall())
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/inventario", methods=["POST"])
def add_inventario():
    try:
        data = request.json
        db = get_db()
        cursor = db.cursor(dictionary=True)
        cursor.execute(
            "INSERT INTO inventario (nombre, cantidad) VALUES (%s, %s)",
            (data["nombre"], data["cantidad"])
        )
        db.commit()
        new_id = cursor.lastrowid
        return jsonify({"id": new_id, "nombre": data["nombre"], "cantidad": data["cantidad"]})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/inventario/<int:id>", methods=["PUT"])
def update_inventario(id):
    try:
        data = request.json
        db = get_db()
        cursor = db.cursor()
        cursor.execute(
            "UPDATE inventario SET nombre=%s, cantidad=%s WHERE id=%s",
            (data["nombre"], data["cantidad"], id)
        )
        db.commit()
        return jsonify({"mensaje": "Inventario actualizado"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/inventario/<int:id>", methods=["DELETE"])
def delete_inventario(id):
    try:
        db = get_db()
        cursor = db.cursor()
        cursor.execute("DELETE FROM inventario WHERE id=%s", (id,))
        db.commit()
        return jsonify({"mensaje": "Ingrediente eliminado"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ─────────────────────────────────────────────
# PROMOCIONES
# ─────────────────────────────────────────────
@app.route("/api/promociones", methods=["GET"])
def get_promociones():
    try:
        db = get_db()
        cursor = db.cursor(dictionary=True)
        cursor.execute("SELECT * FROM promociones")
        return jsonify(cursor.fetchall())
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/promociones", methods=["POST"])
def add_promocion():
    try:
        data = request.json
        db = get_db()
        cursor = db.cursor(dictionary=True)
        cursor.execute(
            "INSERT INTO promociones (nombre, sub, antes, ahora, tag, imagen_url) VALUES (%s, %s, %s, %s, %s, %s)",
            (data.get("nombre"), data.get("sub"), data.get("antes"), data.get("ahora"), data.get("tag"), data.get("imagen_url", ""))
        )
        db.commit()
        new_id = cursor.lastrowid
        return jsonify({**data, "id": new_id}), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/promociones/<int:id>", methods=["PUT"])
def update_promocion(id):
    try:
        data = request.json
        db = get_db()
        cursor = db.cursor()
        cursor.execute(
            "UPDATE promociones SET nombre=%s, sub=%s, antes=%s, ahora=%s, tag=%s, imagen_url=%s WHERE id=%s",
            (data.get("nombre"), data.get("sub"), data.get("antes"), data.get("ahora"), data.get("tag"), data.get("imagen_url", ""), id)
        )
        db.commit()
        return jsonify({**data, "id": id})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/promociones/<int:id>", methods=["DELETE"])
def delete_promocion(id):
    try:
        db = get_db()
        cursor = db.cursor()
        cursor.execute("DELETE FROM promociones WHERE id=%s", (id,))
        db.commit()
        return jsonify({"mensaje": "Promoción eliminada"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ─────────────────────────────────────────────
# PRODUCTOS
# ─────────────────────────────────────────────
@app.route("/api/productos", methods=["GET"])
def get_productos():
    try:
        db = get_db()
        cursor = db.cursor(dictionary=True)
        cursor.execute("SELECT * FROM productos")
        return jsonify(cursor.fetchall())
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/productos", methods=["POST"])
def add_producto():
    try:
        data = request.json
        db = get_db()
        cursor = db.cursor(dictionary=True)
        cursor.execute(
            "INSERT INTO productos (nombre, categoria, emoji, precioMed, precioGra, precioMeg, precioMax, descripcion, imagen_url) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)",
            (data.get("nombre"), data.get("categoria"), data.get("emoji"), data.get("precioMed"), data.get("precioGra"), data.get("precioMeg"), data.get("precioMax"), data.get("descripcion"), data.get("imagen_url", ""))
        )
        db.commit()
        new_id = cursor.lastrowid
        return jsonify({**data, "id": new_id}), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/productos/<int:id>", methods=["PUT"])
def update_producto(id):
    try:
        data = request.json
        db = get_db()
        cursor = db.cursor()
        cursor.execute(
            "UPDATE productos SET nombre=%s, categoria=%s, emoji=%s, precioMed=%s, precioGra=%s, precioMeg=%s, precioMax=%s, descripcion=%s, imagen_url=%s WHERE id=%s",
            (data.get("nombre"), data.get("categoria"), data.get("emoji"), data.get("precioMed"), data.get("precioGra"), data.get("precioMeg"), data.get("precioMax"), data.get("descripcion"), data.get("imagen_url", ""), id)
        )
        db.commit()
        return jsonify({**data, "id": id})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/productos/<int:id>", methods=["DELETE"])
def delete_producto(id):
    try:
        db = get_db()
        cursor = db.cursor()
        cursor.execute("DELETE FROM productos WHERE id=%s", (id,))
        db.commit()
        return jsonify({"mensaje": "Producto eliminado"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ─────────────────────────────────────────────
# INICIAR SERVIDOR
# ─────────────────────────────────────────────
if __name__ == "__main__":
    app.run(debug=True, port=5000)