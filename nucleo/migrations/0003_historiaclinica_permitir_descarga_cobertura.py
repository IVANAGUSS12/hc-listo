from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("nucleo", "0002_documentoadjunto_permitir_descarga_cobertura"),
    ]

    operations = [
        migrations.AddField(
            model_name="historiaclinica",
            name="permitir_descarga_cobertura",
            field=models.BooleanField(default=False),
        ),
    ]
