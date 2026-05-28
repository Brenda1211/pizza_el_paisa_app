import pyodbc

conexion = pyodbc.connect(
    'DRIVER={MariaDB ODBC 3.1 Driver};'
    'SERVER=db-server;'
    'PORT=3306;'
    'DATABASE=el_paisa_de_la_pizza;'
    'UID=root;'
    'PWD=rootpassword'
)