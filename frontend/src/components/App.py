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
        user_input = (
            data.get("username")
            or data.get("nombreusuario")    
            or data.get("usuario")
            or ""
        ).strip()
        pass_input = data.get("password") or data.get("contraseña") or ""

        with connection.cursor() as cursor:
            cursor.execute(
                """
                SELECT id_usuario, nombre, apellidos, telefono, nombreusuario, contraseña
                FROM usuarios
                WHERE nombreusuario = %s
                """,
                [user_input],
            )
            row = cursor.fetchone()

        if row and row[5] == pass_input:
            rol = "admin" if row[4] == "admin" else "user"
            return JsonResponse(
                {
                    "message": "Login exitoso",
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

        return JsonResponse(
            {"error": "Usuario o contraseña incorrectos"},
            status=401,
        )

    except Exception as err:
        return JsonResponse(
            {"error": f"Error de BD: {err}"},
            status=500,
        )


@csrf_exempt
@api_view(["POST"])
def register_view(request):
    try:
        data = _leer_body(request)
        user_input = (
            data.get("username")
            or data.get("nombreusuario")
            or data.get("usuario")
            or ""
        ).strip()
        pass_input = data.get("password") or data.get("contraseña") or ""
        nombre_input = (data.get("nombre") or user_input).strip()
        apellidos_input = (data.get("apellidos") or "").strip()
        telefono_input = (data.get("telefono") or "").strip()

        if not user_input or not pass_input:
            return JsonResponse(
                {"error": "Usuario y contraseña requeridos"},
                status=400,
            )

        with connection.cursor() as cursor:
            cursor.execute(
                "SELECT id_usuario FROM usuarios WHERE nombreusuario = %s",
                [user_input],
            )
            if cursor.fetchone():
                return JsonResponse(
                    {"error": "El nombre de usuario ya existe"},
                    status=400,
                )

            cursor.execute(
                """
                INSERT INTO usuarios (nombre, apellidos, telefono, nombreusuario, contraseña)
                VALUES (%s, %s, %s, %s, %s)
                """,
                [nombre_input, apellidos_input, telefono_input, user_input, pass_input],
            )
            nuevo_id = cursor.lastrowid

        return JsonResponse(
            {
                "message": "Usuario registrado exitosamente",
                "id_usuario": nuevo_id,
                "username": user_input,
                "role": "user",
            },
            status=201,
        )

    except Exception as err:
        return JsonResponse(
            {"error": f"Error de BD: {err}"},
            status=500,
        )