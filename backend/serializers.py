from marshmallow import Schema, fields, validate, ValidationError
from models import User

class UserStatusSerializer(Schema):
    id = fields.Int(required=True)
    username = fields.Str(required=True, validate=validate.Length(min=1))
    is_active = fields.Bool(required=True)
    is_verified = fields.Bool(required=True)

    @staticmethod
    def validate_is_active(value):
        if not isinstance(value, bool):
            raise ValidationError("is_active must be a boolean value.")

    @staticmethod
    def validate_is_verified(value):
        if not isinstance(value, bool):
            raise ValidationError("is_verified must be a boolean value.")

    @staticmethod
    def validate(data):
        if 'is_active' in data:
            UserStatusSerializer.validate_is_active(data['is_active'])
        if 'is_verified' in data:
            UserStatusSerializer.validate_is_verified(data['is_verified'])
        return data