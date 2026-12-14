from datetime import date
import json
from django.db import connection
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from rest_framework.decorators import api_view


def _leer_body(request):
    if hasattr(request, "data") and isinstance(request.data, dict):
        return request.data
    if not request.body:
        return {}
    return json.loads(request.body.decode("utf-8"))


@csrf_exempt
@api_view(["POST"])
def login_view(request):
    try:
        data = _leer_body(request)
        usuario = (data.get("usuario") or data.get("nombreusuario") or data.get("username") or "").strip()
        password = data.get("password") or data.get("contraseña") or ""

        if not usuario or not password:
            return JsonResponse(
                {"error": "Por favor, ingrese usuario y contraseña."},
                status=400,
            )

        with connection.cursor() as cursor:
            cursor.execute(
                """
                SELECT id_usuario, nombre, apellidos, telefono, nombreusuario, contraseña
                FROM usuarios
                WHERE nombreusuario = %s AND contraseña = %s
                """,
                [usuario, password],
            )
            row = cursor.fetchone()

        if not row:
            return JsonResponse(
                {"error": "La contraseña o usuario no coincide con nuestros registros."},
                status=401,
            )

        rol = "admin" if row[4] == "admin" else "user"

        return JsonResponse(
            {
                "id_usuario": row[0],
                "nombre": row[1],
                "apellidos": row[2],
                "telefono": row[3],
                "username": row[4],
                "nombreusuario": row[4],
                "role": rol,
            },
            status=200,
        )

    except Exception as e:
        return JsonResponse(
            {"error": f"Error al iniciar sesión: {str(e)}"},
            status=500,
        )


@csrf_exempt
@api_view(["POST"])
def register_view(request):
    try:
        data = _leer_body(request)
        nombreusuario = (data.get("usuario") or data.get("nombreusuario") or data.get("username") or "").strip()
        password = data.get("password") or data.get("contraseña") or ""
        nombre = (data.get("nombre") or nombreusuario).strip()
        apellidos = (data.get("apellidos") or "").strip()
        telefono = (data.get("telefono") or "").strip()

        if not nombreusuario or not password:
            return JsonResponse(
                {"error": "Por favor, complete usuario y contraseña."},
                status=400,
            )

        with connection.cursor() as cursor:
            cursor.execute(
                "SELECT id_usuario FROM usuarios WHERE nombreusuario = %s",
                [nombreusuario],
            )
            if cursor.fetchone():
                return JsonResponse(
                    {"error": "El usuario ya existe."},
                    status=400,
                )

            cursor.execute(
                """
                INSERT INTO usuarios (nombre, apellidos, telefono, nombreusuario, contraseña)
                VALUES (%s, %s, %s, %s, %s)
                """,
                [nombre, apellidos, telefono, nombreusuario, password],
            )
            nuevo_id = cursor.lastrowid

        return JsonResponse(
            {
                "mensaje": "Usuario registrado con éxito.",
                "id_usuario": nuevo_id,
                "username": nombreusuario,
                "role": "user",
            },
            status=201,
        )

    except Exception as e:
        return JsonResponse(
            {"error": f"Error al registrar usuario: {str(e)}"},
            status=500,
        )


@api_view(["GET"])
def obtener_cultivos(request):
    try:
        ide_usuario = request.GET.get("ide_usuario")
        lista_cultivos = []

        with connection.cursor() as cursor:
            if ide_usuario:
                cursor.execute(
                    """
                    SELECT ide_cultivo, nombre, tipo, estado, fecha, ide_usuario
                    FROM cultivos
                    WHERE ide_usuario = %s
                    ORDER BY ide_cultivo DESC
                    """,
                    [ide_usuario],
                )
            else:
                cursor.execute(
                    """
                    SELECT ide_cultivo, nombre, tipo, estado, fecha, ide_usuario
                    FROM cultivos
                    ORDER BY ide_cultivo DESC
                    """
                )
            rows = cursor.fetchall()

        for row in rows:
            lista_cultivos.append(
                {
                    "ide_cultivo": row[0],
                    "nombre": row[1],
                    "tipo": row[2],
                    "estado": row[3],
                    "fecha": str(row[4]) if row[4] is not None else None,
                    "ide_usuario": row[5],
                }
            )

        return JsonResponse(lista_cultivos, safe=False, status=200)

    except Exception as e:
        return JsonResponse(
            {"error": f"Error al obtener cultivos: {str(e)}"},
            status=500,
        )


@csrf_exempt
@api_view(["POST"])
def crear_cultivo(request):
    try:
        data = _leer_body(request)
        nombre = (data.get("nombre") or "").strip()
        tipo = (data.get("tipo") or "Vertical").strip()
        estado = (data.get("estado") or "Activo").strip()
        fecha = data.get("fecha") or date.today().isoformat()
        ide_usuario = data.get("ide_usuario")

        if not nombre or not ide_usuario:
            return JsonResponse(
                {"error": "Por favor, ingrese nombre del cultivo e ide_usuario."},
                status=400,
            )

        with connection.cursor() as cursor:
            cursor.execute(
                """
                INSERT INTO cultivos (nombre, tipo, estado, fecha, ide_usuario)
                VALUES (%s, %s, %s, %s, %s)
                """,
                [nombre, tipo, estado, fecha, ide_usuario],
            )
            nuevo_id = cursor.lastrowid

        return JsonResponse(
            {
                "mensaje": "Cultivo agregado con éxito.",
                "ide_cultivo": nuevo_id,
                "nombre": nombre,
                "tipo": tipo,
                "estado": estado,
                "fecha": str(fecha),
                "ide_usuario": ide_usuario,
            },
            status=201,
        )

    except Exception as e:
        return JsonResponse(
            {"error": f"Error al crear cultivo: {str(e)}"},
            status=500,
        )


@csrf_exempt
@api_view(["PUT", "PATCH"])
def actualizar_cultivo(request, ide_cultivo):
    try:
        data = _leer_body(request)
        nombre = (data.get("nombre") or "").strip()
        tipo = (data.get("tipo") or "Vertical").strip()
        estado = (data.get("estado") or "Activo").strip()
        fecha = data.get("fecha") or date.today().isoformat()

        if not nombre:
            return JsonResponse(
                {"error": "El nombre del cultivo es obligatorio."},
                status=400,
            )

        with connection.cursor() as cursor:
            cursor.execute(
                """
                UPDATE cultivos
                SET nombre = %s, tipo = %s, estado = %s, fecha = %s
                WHERE ide_cultivo = %s
                """,
                [nombre, tipo, estado, fecha, ide_cultivo],
            )
            if cursor.rowcount == 0:
                return JsonResponse(
                    {"error": "No se encontró el cultivo indicado."},
                    status=404,
                )

        return JsonResponse(
            {
                "mensaje": "Cultivo actualizado con éxito.",
                "ide_cultivo": ide_cultivo,
                "nombre": nombre,
                "tipo": tipo,
                "estado": estado,
                "fecha": str(fecha),
            },
            status=200,
        )

    except Exception as e:
        return JsonResponse(
            {"error": f"Error al actualizar cultivo: {str(e)}"},
            status=500,
        )


@csrf_exempt
@api_view(["DELETE"])
def eliminar_cultivo(request, ide_cultivo):
    try:
        with connection.cursor() as cursor:
            cursor.execute(
                "DELETE FROM cultivos WHERE ide_cultivo = %s",
                [ide_cultivo],
            )
            if cursor.rowcount == 0:
                return JsonResponse(
                    {"error": "No se encontró el cultivo indicado."},
                    status=404,
                )

        return JsonResponse(
            {"mensaje": "Cultivo eliminado con éxito."},
            status=200,
        )

    except Exception as e:
        return JsonResponse(
            {"error": f"Error al eliminar cultivo: {str(e)}"},
            status=500,
        )