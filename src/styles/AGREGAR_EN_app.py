# ─────────────────────────────────────────────────────────────
# PASO 1: Agrega esto en tu app.py
# Pégalo junto a tus otros endpoints de /api/pedidos, /api/inventario
# ─────────────────────────────────────────────────────────────

# ── PASO 1A: Crea la tabla en MySQL (ejecuta esto UNA sola vez) ──
# Puedes correrlo directo en MySQL Workbench o en tu terminal:
#
# CREATE TABLE promociones (
#   id INT AUTO_INCREMENT PRIMARY KEY,
#   nombre VARCHAR(100) NOT NULL,
#   sub VARCHAR(150),
#   antes DECIMAL(10,2),
#   ahora DECIMAL(10,2),
#   tag VARCHAR(50),
#   imagen_url VARCHAR(300)
# );
#
# INSERT INTO promociones (nombre, sub, antes, ahora, tag, imagen_url) VALUES
# ('Pepperoni',  'Mediana + Refresco', 170, 149, '12% off', ''),
# ('Hawaiana',   'Grande + Papas',     220, 189, '14% off', ''),
# ('4 Quesos',   'Mega + Bebida',      250, 210, '16% off', '');


# ── PASO 1B: Pega estos endpoints en tu app.py ──

@app.route("/api/promociones", methods=["GET"])
def get_promociones():
    try:
        cursor = db.cursor(dictionary=True)
        cursor.execute("SELECT * FROM promociones")
        data = cursor.fetchall()
        return jsonify(data)
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/promociones", methods=["POST"])
def add_promocion():
    try:
        body = request.get_json()
        cursor = db.cursor()
        cursor.execute(
            "INSERT INTO promociones (nombre, sub, antes, ahora, tag, imagen_url) VALUES (%s, %s, %s, %s, %s, %s)",
            (body["nombre"], body["sub"], body["antes"], body["ahora"], body["tag"], body.get("imagen_url", ""))
        )
        db.commit()
        return jsonify({"id": cursor.lastrowid}), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/promociones/<int:id>", methods=["PUT"])
def update_promocion(id):
    try:
        body = request.get_json()
        cursor = db.cursor()
        cursor.execute(
            "UPDATE promociones SET nombre=%s, sub=%s, antes=%s, ahora=%s, tag=%s, imagen_url=%s WHERE id=%s",
            (body["nombre"], body["sub"], body["antes"], body["ahora"], body["tag"], body.get("imagen_url", ""), id)
        )
        db.commit()
        return jsonify({"ok": True})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/promociones/<int:id>", methods=["DELETE"])
def delete_promocion(id):
    try:
        cursor = db.cursor()
        cursor.execute("DELETE FROM promociones WHERE id=%s", (id,))
        db.commit()
        return jsonify({"ok": True})
    except Exception as e:
        return jsonify({"error": str(e)}), 500
