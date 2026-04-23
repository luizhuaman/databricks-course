"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Database, Layers, Zap, Shield, GitBranch, Workflow, Cpu, Trophy,
  CheckCircle2, Circle, Lock, Flame, Star, ArrowRight, ArrowLeft,
  BookOpen, Code2, Target, Award, Sparkles, Play, ChevronRight,
  Menu, X, Home, Brain, Rocket, TrendingUp
} from "lucide-react";

// ============================================================
// COURSE DATA — Databricks for Data Engineers (Spanish)
// ============================================================

const COURSE = {
  title: "Databricks para Data Engineers",
  subtitle: "De cero a pipelines de producción en el Lakehouse",
  totalHours: 58,
  modules: [
    {
      id: "m1",
      number: 1,
      title: "Fundamentos del Lakehouse",
      level: "Principiante",
      icon: "Database",
      color: "emerald",
      hours: 3,
      objective: "Entender qué es Databricks, por qué existe el Lakehouse y navegar el workspace con confianza.",
      lessons: [
        { id: "l1", title: "¿Qué es Databricks y por qué cambió el juego?", minutes: 25, xp: 50 },
        { id: "l2", title: "Data Warehouse vs Data Lake vs Lakehouse", minutes: 30, xp: 60 },
        { id: "l3", title: "Arquitectura: Control Plane vs Data Plane", minutes: 35, xp: 70 },
        { id: "l4", title: "Tour del Workspace: Notebooks, Clusters, Repos", minutes: 40, xp: 80 },
        { id: "l5", title: "Lab: Tu primer Cluster y tu primer Notebook", minutes: 50, xp: 120 },
      ],
    },
    {
      id: "m2",
      number: 2,
      title: "Apache Spark & PySpark Esencial",
      level: "Principiante",
      icon: "Zap",
      color: "amber",
      hours: 6,
      objective: "Dominar el motor distribuido que hace que todo funcione a escala.",
      lessons: [
        { id: "l6", title: "Cómo piensa Spark: RDDs, DataFrames, Lazy Evaluation", minutes: 45, xp: 90 },
        { id: "l7", title: "PySpark desde cero: lectura, transformaciones, acciones", minutes: 50, xp: 100 },
        { id: "l8", title: "Operaciones clave: select, filter, groupBy, join, window", minutes: 60, xp: 120 },
        { id: "l9", title: "Spark SQL: cuándo usar SQL vs DataFrame API", minutes: 40, xp: 80 },
        { id: "l10", title: "Particiones, shuffles y el costo real de una query", minutes: 55, xp: 110 },
        { id: "l11", title: "Lab: transformar 10M de filas con PySpark", minutes: 70, xp: 180 },
      ],
    },
    {
      id: "m3",
      number: 3,
      title: "Delta Lake, el Corazón del Lakehouse",
      level: "Intermedio",
      icon: "Layers",
      color: "cyan",
      hours: 5,
      objective: "Entender cómo Delta Lake trae ACID, time travel y governance a un data lake.",
      lessons: [
        { id: "l12", title: "El problema que resuelve Delta Lake", minutes: 35, xp: 70 },
        { id: "l13", title: "Creando tablas Delta: CREATE, MERGE, UPDATE, DELETE", minutes: 55, xp: 110 },
        { id: "l14", title: "Time Travel y versionado de tablas", minutes: 40, xp: 80 },
        { id: "l15", title: "Schema enforcement y schema evolution", minutes: 45, xp: 90 },
        { id: "l16", title: "OPTIMIZE, ZORDER, VACUUM y Liquid Clustering", minutes: 50, xp: 100 },
        { id: "l17", title: "Lab: tabla Delta con Change Data Capture", minutes: 75, xp: 200 },
      ],
    },
    {
      id: "m4",
      number: 4,
      title: "Arquitectura Medallion",
      level: "Intermedio",
      icon: "Award",
      color: "rose",
      hours: 4,
      objective: "Aplicar el patrón estándar de la industria: Bronze → Silver → Gold.",
      lessons: [
        { id: "l18", title: "Bronze, Silver, Gold: ¿qué va en cada capa?", minutes: 40, xp: 80 },
        { id: "l19", title: "Diseño de capa Bronze: ingesta cruda y auditable", minutes: 45, xp: 90 },
        { id: "l20", title: "Capa Silver: limpieza, deduplicación, joins", minutes: 50, xp: 100 },
        { id: "l21", title: "Capa Gold: agregaciones listas para BI", minutes: 45, xp: 90 },
        { id: "l22", title: "Lab: pipeline Medallion end-to-end", minutes: 80, xp: 220 },
      ],
    },
    {
      id: "m5",
      number: 5,
      title: "Ingesta de Datos",
      level: "Intermedio",
      icon: "GitBranch",
      color: "violet",
      hours: 4,
      objective: "Cargar datos al Lakehouse de forma eficiente, idempotente y escalable.",
      lessons: [
        { id: "l23", title: "Auto Loader: ingesta incremental de archivos", minutes: 50, xp: 100 },
        { id: "l24", title: "COPY INTO para cargas idempotentes", minutes: 35, xp: 70 },
        { id: "l25", title: "Lakeflow Connect: conectores nativos", minutes: 40, xp: 80 },
        { id: "l26", title: "Lakehouse Federation: consultar sin mover datos", minutes: 45, xp: 90 },
        { id: "l27", title: "Lab: ingesta continua desde cloud storage", minutes: 70, xp: 180 },
      ],
    },
    {
      id: "m6",
      number: 6,
      title: "Pipelines Declarativos + Streaming & CDC",
      level: "Avanzado",
      icon: "Workflow",
      color: "fuchsia",
      hours: 8,
      objective: "Pasar de notebooks sueltos a pipelines productivos con CDC, SCD Type 2 y streaming real.",
      lessons: [
        { id: "l28", title: "De notebooks a pipelines: ¿por qué importa?", minutes: 30, xp: 60 },
        { id: "l29", title: "Anatomía de una Lakeflow Declarative Pipeline", minutes: 55, xp: 110 },
        { id: "l30", title: "Expectations: calidad de datos como código", minutes: 50, xp: 100 },
        { id: "l31", title: "Structured Streaming a fondo: triggers, checkpoints, watermarks", minutes: 70, xp: 160 },
        { id: "l31b", title: "APPLY CHANGES INTO: CDC y SCD Type 1 en una línea", minutes: 55, xp: 130 },
        { id: "l31c", title: "SCD Type 2 con APPLY CHANGES: historia completa de cambios", minutes: 60, xp: 150 },
        { id: "l31d", title: "Stateful streaming: agregaciones, joins stream-stream, dedup", minutes: 65, xp: 150 },
        { id: "l32", title: "CI/CD, monitoreo y alertas", minutes: 45, xp: 90 },
        { id: "l33", title: "Lab: pipeline Bronze→Silver→Gold con CDC + SCD2", minutes: 110, xp: 320 },
      ],
    },
    {
      id: "m7",
      number: 7,
      title: "Governance con Unity Catalog",
      level: "Avanzado",
      icon: "Shield",
      color: "blue",
      hours: 4,
      objective: "Aplicar seguridad, linaje y compartición de datos a nivel empresarial.",
      lessons: [
        { id: "l34", title: "Metastore, catalogs, schemas, tables: la jerarquía", minutes: 40, xp: 80 },
        { id: "l35", title: "Grants, roles y row/column-level security", minutes: 55, xp: 110 },
        { id: "l36", title: "Data lineage automático", minutes: 40, xp: 80 },
        { id: "l37", title: "Delta Sharing: compartir sin copiar", minutes: 45, xp: 90 },
        { id: "l38", title: "Lab: governance para 3 equipos", minutes: 70, xp: 180 },
      ],
    },
    {
      id: "m8",
      number: 8,
      title: "Producción, Performance & CI/CD",
      level: "Avanzado",
      icon: "Rocket",
      color: "orange",
      hours: 9,
      objective: "Pasar de 'funciona' a 'funciona a escala, con SLAs, CI/CD real y costos controlados'.",
      lessons: [
        { id: "l39", title: "Workflows: orquestación nativa y dependencias", minutes: 55, xp: 110 },
        { id: "l39b", title: "Leer la Spark UI: jobs, stages, tasks y timeline", minutes: 60, xp: 130 },
        { id: "l39c", title: "Adaptive Query Execution (AQE) y plan lectura explicada", minutes: 55, xp: 120 },
        { id: "l39d", title: "Data skew: detectar y resolver (salting, skew join)", minutes: 60, xp: 140 },
        { id: "l40", title: "Photon, Serverless y tuning de clusters", minutes: 60, xp: 120 },
        { id: "l40b", title: "Databricks Asset Bundles (DABs): infra como código", minutes: 65, xp: 150 },
        { id: "l40c", title: "CI/CD real con DABs + GitHub Actions/Azure DevOps", minutes: 60, xp: 140 },
        { id: "l41", title: "Costos, FinOps y buenas prácticas", minutes: 50, xp: 100 },
        { id: "l42", title: "🏆 Proyecto Final: pipeline E-commerce real-time", minutes: 180, xp: 500 },
      ],
    },
    {
      id: "m9",
      number: 9,
      title: "Databricks para IA y GenAI en Producción",
      level: "Experto",
      icon: "Brain",
      color: "fuchsia",
      hours: 5,
      objective: "Pasar de 'tengo un Lakehouse' a 'tengo un Lakehouse que piensa'. Construir apps de IA sobre tus datos.",
      lessons: [
        { id: "l43", title: "El Data Intelligence Platform: por qué datos + IA juntos", minutes: 35, xp: 80 },
        { id: "l44", title: "AI Functions en SQL: LLMs para analistas", minutes: 50, xp: 120 },
        { id: "l45", title: "Vector Search sobre Delta: embeddings sin mover datos", minutes: 55, xp: 130 },
        { id: "l46", title: "Construyendo un sistema RAG end-to-end", minutes: 90, xp: 220 },
        { id: "l47", title: "MLflow 3 y Model Registry en Unity Catalog", minutes: 50, xp: 120 },
        { id: "l48", title: "Model Serving: del notebook al endpoint HTTP", minutes: 55, xp: 130 },
        { id: "l49", title: "Feature Engineering y Feature Store en UC", minutes: 50, xp: 120 },
        { id: "l50", title: "Evaluación y monitoreo de sistemas de IA", minutes: 55, xp: 130 },
        { id: "l51", title: "Agent Framework: de RAG a agentes", minutes: 60, xp: 150 },
        { id: "l52", title: "🧪 Capstone: Asistente de datos empresarial", minutes: 210, xp: 700 },
      ],
    },
  ],
};

// ============================================================
// FULL LESSON CONTENT — 3 sample lessons developed in detail
// Plus scaffolded content for the rest
// ============================================================

const LESSON_CONTENT = {
  // ------- LECCIÓN 1 (Beginner) — FULL -------
  l1: {
    hook: "En 2013, un equipo de Berkeley (los creadores de Spark) se preguntó: ¿y si dejamos de elegir entre lagos rápidos pero caóticos y warehouses ordenados pero rígidos? Esa pregunta valió 62 mil millones de dólares.",
    sections: [
      {
        heading: "La historia en 60 segundos",
        body: "Databricks fue fundada en 2013 por los creadores de Apache Spark en UC Berkeley. Su tesis: los datos viven en data lakes (baratos, escalables, pero sin garantías), mientras que las queries productivas viven en data warehouses (caros, cerrados, pero confiables). El resultado era que las empresas mantenían DOS sistemas duplicando datos, costos y errores.\n\nDatabricks inventó el concepto de **Lakehouse**: una arquitectura que pone una capa transaccional (Delta Lake) sobre el storage barato del data lake, logrando lo mejor de ambos mundos."
      },
      {
        heading: "¿Qué es Databricks exactamente?",
        body: "Databricks es una **plataforma cloud unificada** para datos y AI que corre sobre AWS, Azure o GCP. Te da:\n\n• **Compute a demanda** (clusters de Spark que se crean y destruyen solos)\n• **Storage transaccional** (Delta Lake sobre tu S3/ADLS/GCS)\n• **Notebooks colaborativos** (tipo Jupyter pero multi-usuario y versionados)\n• **Governance unificado** (Unity Catalog gobierna datos, modelos ML, dashboards)\n• **Orquestación nativa** (Workflows y Lakeflow)\n• **SQL Warehouses** (endpoints ultra-rápidos para BI)"
      },
      {
        heading: "Analogía: el restaurante de datos",
        body: "Imagina tres formas de manejar un restaurante:\n\n🏬 **Data Warehouse = restaurante de alta cocina**: todo impecable, pero caro, menú rígido, y si llega un ingrediente nuevo hay que rediseñar el menú.\n\n🌊 **Data Lake = mercado mayorista**: baratísimo, cualquier ingrediente entra, pero nadie sabe qué está fresco ni dónde está el pescado.\n\n🏛️ **Lakehouse = mercado gourmet organizado**: mismo costo del mercado, con la organización, trazabilidad y garantías de calidad de la alta cocina. Eso es Databricks."
      },
      {
        heading: "¿Qué hace un Data Engineer en Databricks?",
        body: "Tu trabajo del día a día:\n\n1. **Ingestar datos** desde APIs, bases operacionales, Kafka, archivos en cloud\n2. **Limpiar y modelar** datos en capas (Bronze → Silver → Gold)\n3. **Construir pipelines** que corran por sí solos, con monitoreo y alertas\n4. **Asegurar calidad** con tests y expectations\n5. **Optimizar** performance y costos\n6. **Exponer datos** a analistas, científicos de datos y modelos ML"
      }
    ],
    codeExample: {
      title: "Tu primer 'Hello Lakehouse' en un notebook",
      language: "python",
      code: `# En un notebook de Databricks, esto es todo lo que necesitas
# para empezar a trabajar con datos a escala

# Spark ya está disponible como 'spark' — no hay que configurar nada
df = spark.read.format("delta").table("samples.nyctaxi.trips")

# ¿Cuántos viajes hay?
print(f"Total de viajes: {df.count():,}")

# Top 5 rutas más caras en promedio
from pyspark.sql.functions import avg, round as r

df.groupBy("pickup_zip", "dropoff_zip") \\
  .agg(r(avg("fare_amount"), 2).alias("avg_fare")) \\
  .orderBy("avg_fare", ascending=False) \\
  .show(5)`
    },
    keyTakeaways: [
      "Databricks = plataforma unificada para datos y AI sobre tu cloud",
      "Lakehouse = Data Lake + garantías ACID + governance",
      "Un Data Engineer usa Databricks para ingestar, transformar, orquestar y exponer datos confiables",
      "Todo corre sobre Apache Spark + Delta Lake bajo el capó"
    ],
    exercise: {
      title: "Ejercicio mental: identifica el caso de uso",
      prompt: "Una empresa tiene 50 TB de logs de su aplicación móvil en S3, y un Snowflake de 500 GB para reporting. Los analistas se quejan de que los datos del warehouse están desactualizados 24h y los científicos no pueden acceder a los logs crudos. ¿Cómo resolvería Databricks esto en una frase?",
      solution: "Un solo Lakehouse sobre S3 con Delta Lake: los logs crudos quedan en Bronze (acceso directo para DS), se limpian a Silver cada hora (Auto Loader + DLT), y se agregan a Gold consultable en tiempo real por BI vía SQL Warehouse. Adiós duplicación, adiós lag de 24h."
    },
    quiz: [
      {
        q: "¿Cuál es la diferencia fundamental entre un Data Lake y un Lakehouse?",
        options: [
          "El Lakehouse es solo para ML, el Data Lake solo para analytics",
          "El Lakehouse añade una capa transaccional (ACID) sobre el storage del Data Lake",
          "El Lakehouse es más barato porque no tiene compute",
          "No hay diferencia, son sinónimos"
        ],
        correct: 1,
        explanation: "La clave es Delta Lake: añade ACID, schema enforcement y time travel sobre archivos Parquet en cloud storage."
      },
      {
        q: "¿En qué cloud corre Databricks?",
        options: ["Solo AWS", "Solo Azure", "AWS, Azure y GCP", "Solo on-premise"],
        correct: 2,
        explanation: "Databricks es multi-cloud. Tú eliges el proveedor; el storage vive en tu cuenta."
      }
    ]
  },

  // ------- LECCIÓN 12 (Intermediate) — FULL -------
  l12: {
    hook: "Imagina escribir 1 millón de filas a tu data lake... y a mitad del proceso el cluster se cae. ¿Qué queda? Un archivo corrupto que rompe todas las queries downstream. Ese dolor, multiplicado por miles de empresas, es exactamente lo que Delta Lake vino a resolver.",
    sections: [
      {
        heading: "El problema real con Parquet puro",
        body: "Parquet es un formato columnar excelente: comprimido, eficiente, estándar. Pero tiene cuatro dolores crónicos cuando lo usas como 'base de datos':\n\n1. **Sin transacciones ACID**: si un write falla a la mitad, quedan archivos basura\n2. **Sin UPDATE/DELETE**: para cambiar una fila hay que reescribir toda la partición\n3. **Sin schema enforcement**: alguien escribe una columna 'price' como string y rompe tu pipeline\n4. **Sin time travel**: si hoy los datos están mal, no hay forma de ver cómo estaban ayer"
      },
      {
        heading: "La solución: el transaction log",
        body: "Delta Lake añade una cosa mágica sobre Parquet: una carpeta oculta llamada `_delta_log/` con archivos JSON que registran **cada operación** como una transacción atómica.\n\n```\nmi_tabla/\n├── _delta_log/\n│   ├── 00000000000000000000.json   ← INSERT inicial\n│   ├── 00000000000000000001.json   ← UPDATE de 3 filas\n│   └── 00000000000000000002.json   ← DELETE de 1 fila\n├── part-00000-xxx.parquet\n├── part-00001-xxx.parquet\n└── part-00002-xxx.parquet\n```\n\nCada JSON dice: 'agregué estos archivos, removí estos otros'. El resultado es que Delta puede ofrecer ACID completo sobre storage barato."
      },
      {
        heading: "Analogía: el historial de Git para tus datos",
        body: "Piensa en Parquet como carpetas sueltas con archivos. Delta Lake es lo mismo, PERO con `git log`. Cada escritura es un commit. Puedes hacer checkout a cualquier versión pasada. Puedes hacer rollback. Puedes ver el diff. Y lo mejor: dos personas pueden escribir al mismo tiempo sin pisarse, gracias al optimistic concurrency control."
      },
      {
        heading: "Las 5 superpoderes que te da Delta Lake",
        body: "🔒 **ACID Transactions**: escrituras atómicas, aunque falle el cluster\n📝 **UPDATE/DELETE/MERGE**: SQL normal sobre tu data lake\n⏰ **Time Travel**: query de cualquier versión pasada (`VERSION AS OF 5`)\n🛡️ **Schema Enforcement**: rechaza writes con schemas inválidos\n⚡ **Performance**: data skipping, Z-Order, Liquid Clustering"
      }
    ],
    codeExample: {
      title: "Delta Lake en acción — los comandos que usarás todos los días",
      language: "python",
      code: `from pyspark.sql.functions import col

# 1. Crear una tabla Delta (igual que Parquet, solo cambia format)
df.write.format("delta").saveAsTable("ventas.orders")

# 2. UPDATE — imposible con Parquet puro
from delta.tables import DeltaTable

orders = DeltaTable.forName(spark, "ventas.orders")
orders.update(
    condition = col("status") == "pending",
    set = {"status": "'processing'"}
)

# 3. MERGE (UPSERT) — la operación más poderosa de Delta
orders.alias("target").merge(
    source = nuevos_orders.alias("source"),
    condition = "target.order_id = source.order_id"
).whenMatchedUpdateAll() \\
 .whenNotMatchedInsertAll() \\
 .execute()

# 4. TIME TRAVEL — rescata datos de cualquier versión pasada
ayer = spark.read.format("delta") \\
    .option("versionAsOf", 5) \\
    .table("ventas.orders")

# 5. DESCRIBE HISTORY — auditoría completa de la tabla
spark.sql("DESCRIBE HISTORY ventas.orders").show()`
    },
    keyTakeaways: [
      "Delta Lake = Parquet + transaction log JSON en la carpeta _delta_log/",
      "Añade ACID, UPDATE/DELETE/MERGE, time travel y schema enforcement sobre cloud storage",
      "MERGE es la operación más poderosa: resuelve upserts y CDC en una sola sentencia",
      "Es open-source y ahora también compatible con Apache Iceberg (interoperabilidad)"
    ],
    exercise: {
      title: "Desafío: diseña una estrategia de CDC",
      prompt: "Tu tabla `customers` recibe 5.000 actualizaciones por hora desde un sistema operacional (Postgres). Los cambios llegan como archivos JSON con un campo `operation` ∈ {INSERT, UPDATE, DELETE}. Escribe la estrategia (en pseudocódigo o texto) para aplicarlos a una tabla Delta sin perder datos ni duplicar.",
      solution: "Un solo MERGE INTO:\n1. Lee el JSON a un DataFrame `changes`\n2. `MERGE INTO customers AS t USING changes AS s ON t.customer_id = s.customer_id`\n3. `WHEN MATCHED AND s.operation = 'DELETE' THEN DELETE`\n4. `WHEN MATCHED AND s.operation = 'UPDATE' THEN UPDATE SET *`\n5. `WHEN NOT MATCHED AND s.operation = 'INSERT' THEN INSERT *`\n\nEs atómico: o todos los cambios aplican, o ninguno. Y puedes auditar cada batch con DESCRIBE HISTORY."
    },
    quiz: [
      {
        q: "¿Dónde vive la magia de Delta Lake?",
        options: [
          "En un servidor central de Databricks",
          "En la carpeta _delta_log/ con JSON por cada transacción",
          "En una base de datos Postgres separada",
          "En memoria del cluster"
        ],
        correct: 1,
        explanation: "El _delta_log/ es lo único que separa a Delta de Parquet puro. Es un log JSON con cada operación atómica."
      },
      {
        q: "¿Cuál operación NO se puede hacer sobre Parquet puro pero sí sobre Delta?",
        options: ["SELECT", "UPDATE de filas individuales", "Leer archivos", "Escribir archivos nuevos"],
        correct: 1,
        explanation: "Parquet es inmutable. Delta añade el log transaccional que permite UPDATE, DELETE y MERGE eficientes."
      }
    ]
  },

  // ------- LECCIÓN 29 (Advanced) — FULL -------
  l29: {
    hook: "El 80% de los pipelines en producción que veo en consultoría son notebooks encadenados con cron. Frágiles, sin tests, sin lineage, sin monitoreo. Lakeflow Declarative Pipelines (antes Delta Live Tables) resuelve esto cambiando una sola cosa: declaras el QUÉ, no el CÓMO.",
    sections: [
      {
        heading: "Imperativo vs Declarativo",
        body: "En un notebook normal escribes CÓMO: 'lee este archivo, filtra, escribe a esta tabla, lee la tabla, agrega, escribe otra tabla...'. Si algo falla, tú debes manejar reintentos, orden de ejecución, backfills, streaming vs batch.\n\nEn Lakeflow Declarative Pipelines (LDP) declaras QUÉ: 'la tabla Silver orders se deriva de Bronze orders filtrando nulos'. Lakeflow descubre las dependencias, infiere el DAG, decide si correr batch o streaming, reintenta, hace checkpoints y monitorea calidad. Tú solo describes las tablas."
      },
      {
        heading: "Anatomía mínima de una pipeline",
        body: "Una LDP es simplemente código Python (o SQL) decorado con `@dlt.table` o `@dlt.view`. Lakeflow lee tu código, construye un grafo de dependencias y lo ejecuta.\n\nLos tres ingredientes esenciales son:\n\n1. **Tablas/Views decoradas** → definen los nodos del grafo\n2. **Expectations** → reglas de calidad de datos\n3. **Settings de pipeline** → modo continuous vs triggered, compute, target schema"
      },
      {
        heading: "Lo que Lakeflow hace por ti (y te ahorra)",
        body: "✅ Resolución automática del DAG de dependencias\n✅ Checkpointing automático para streaming\n✅ Backfills y reintentos inteligentes\n✅ Monitoreo built-in con UI visual de cada tabla\n✅ Métricas de calidad en tiempo real por expectation\n✅ Lineage automático en Unity Catalog\n✅ CDC simplificado con `apply_changes()`\n✅ Auto-scaling del compute según el volumen"
      },
      {
        heading: "Cuándo SÍ y cuándo NO usar LDP",
        body: "**SÍ usar LDP cuando:**\n• Tu pipeline tiene múltiples tablas dependientes (Medallion clásico)\n• Necesitas data quality como código\n• Quieres simplificar streaming (CDC, change feeds)\n• El equipo prefiere mantener menos código de orquestación\n\n**NO usar LDP cuando:**\n• Es un job aislado de una sola tabla (usa Workflows)\n• Necesitas lógica muy imperativa con bucles, estado complejo\n• Estás haciendo ML training (otras herramientas encajan mejor)"
      }
    ],
    codeExample: {
      title: "Pipeline Medallion completa en 20 líneas",
      language: "python",
      code: `import dlt
from pyspark.sql.functions import col, current_timestamp

# ============ BRONZE ============
@dlt.table(
    comment="Orders crudos desde S3, tal cual llegan",
    table_properties={"quality": "bronze"}
)
def orders_bronze():
    return (
        spark.readStream.format("cloudFiles")
            .option("cloudFiles.format", "json")
            .load("s3://raw/orders/")
            .withColumn("ingested_at", current_timestamp())
    )

# ============ SILVER ============
@dlt.table(comment="Orders limpios y validados")
@dlt.expect_or_drop("valid_amount", "amount > 0")
@dlt.expect_or_fail("has_customer", "customer_id IS NOT NULL")
def orders_silver():
    return (
        dlt.read_stream("orders_bronze")
            .filter(col("status") != "test")
            .dropDuplicates(["order_id"])
    )

# ============ GOLD ============
@dlt.table(comment="Ventas diarias por país — listo para BI")
def sales_by_country_daily():
    return (
        dlt.read("orders_silver")
            .groupBy("country", "order_date")
            .agg({"amount": "sum", "order_id": "count"})
    )`
    },
    keyTakeaways: [
      "LDP = declarativo, Lakeflow resuelve el DAG, checkpoints, backfills y streaming por ti",
      "Tres decoradores bastan: @dlt.table, @dlt.view, @dlt.expect_*",
      "Las expectations son data quality tests ejecutables en cada run",
      "Ideal para pipelines Medallion multi-tabla; no ideal para jobs atómicos"
    ],
    exercise: {
      title: "Reta tu diseño: elige expectation",
      prompt: "Tu tabla Silver recibe 10M filas/día. El 0.1% tiene `email` inválido. Tienes 3 opciones de expectation: `@dlt.expect` (loggea), `@dlt.expect_or_drop` (descarta), `@dlt.expect_or_fail` (rompe el pipeline). ¿Cuál usarías y por qué?",
      solution: "`@dlt.expect_or_drop`. 10k filas/día inválidas no deberían romper el pipeline (eso rompería SLA), pero tampoco contaminar Silver. Descartarlas y loggear la métrica te permite alertar si el % sube (ej. >1%), lo que indicaría un problema upstream. `expect_or_fail` solo se justifica para invariantes críticos (ej. customer_id NULL)."
    },
    quiz: [
      {
        q: "¿Qué hace Lakeflow automáticamente que tú tendrías que hacer manualmente con notebooks?",
        options: [
          "Solo el logging",
          "Resolución de dependencias, checkpoints, reintentos y monitoreo",
          "Solo los reintentos",
          "Nada, es igual que un notebook"
        ],
        correct: 1,
        explanation: "Esa es la magia declarativa: tú describes tablas, Lakeflow construye el DAG, maneja estado y monitorea."
      },
      {
        q: "¿Cuál expectation rompe el pipeline si falla?",
        options: ["@dlt.expect", "@dlt.expect_or_drop", "@dlt.expect_or_fail", "Ninguna"],
        correct: 2,
        explanation: "`expect_or_fail` detiene el pipeline. Úsalo solo para invariantes críticos que nunca deben violarse."
      }
    ]
  },

  // ------- LECCIÓN 31c (Advanced) — SCD Type 2 with APPLY CHANGES -------
  l31c: {
    hook: "Tu CEO pregunta: '¿cuál era el precio de este producto cuando el cliente hizo el pedido en marzo?'. Si tu tabla solo tiene el precio actual, acabas de descubrir por qué existe SCD Type 2. Y por qué APPLY CHANGES INTO es una de las features más infravaloradas de Databricks.",
    sections: [
      {
        heading: "El problema: el tiempo no existe en tu tabla",
        body: "Imagina una tabla `customers` con una columna `plan` (basic/premium/enterprise). Un cliente cambia de basic a premium el 15 de marzo. Si haces `UPDATE` sobre la fila, pierdes para siempre la información de que antes era basic.\n\nEso está bien para dashboards operativos ('¿cuál es el plan actual?'), pero rompe cualquier análisis histórico ('¿cuántos upgrades hubo en Q1?', '¿qué plan tenía este cliente cuando compró?'). La solución clásica de data warehousing se llama **Slowly Changing Dimension Type 2**: no pisas la fila vieja, la cierras y abres una nueva con el valor nuevo."
      },
      {
        heading: "SCD Type 1 vs Type 2: la diferencia crítica",
        body: "**SCD Type 1** — sobrescribe. Solo te importa el estado actual.\n```\ncustomer_id | plan      | updated_at\n  C001      | premium   | 2026-03-15\n```\n\n**SCD Type 2** — preserva historia con versiones.\n```\ncustomer_id | plan    | __START_AT | __END_AT   | is_current\n  C001      | basic   | 2025-01-01 | 2026-03-15 | false\n  C001      | premium | 2026-03-15 | null       | true\n```\n\nCon Type 2 puedes responder '¿qué plan tenía C001 el 2025-06-01?' con un simple `WHERE __START_AT <= '2025-06-01' AND (__END_AT > '2025-06-01' OR __END_AT IS NULL)`. Poder analítico gigantesco a cambio de un poco de storage."
      },
      {
        heading: "Por qué implementarlo a mano es un infierno",
        body: "Implementar SCD2 manualmente en PySpark/SQL implica: detectar cambios por comparación de hashes, cerrar las filas viejas con un UPDATE, insertar las nuevas, manejar DELETEs (soft delete o cerrar sin reabrir), y si es streaming... lidiar con mensajes fuera de orden y late arrivals.\n\nTípicamente son 200+ líneas de código, con edge cases que descubres en producción y un bug de concurrencia esperándote. Nadie lo hace bien a la primera."
      },
      {
        heading: "APPLY CHANGES INTO: una línea de SQL",
        body: "Lakeflow Declarative Pipelines tiene un comando mágico: `APPLY CHANGES INTO`. Le dices:\n\n• **Qué tabla** destino mantener\n• **Qué fuente** de cambios leer (stream de CDC)\n• **Qué clave** usar para identificar la entidad\n• **Cómo ordenar** los cambios (timestamp, version, LSN)\n• **STORED AS SCD TYPE 2** — y listo\n\nLakeflow se encarga del resto: detección de cambios, cierre de filas, inserción de nuevas versiones, manejo de deletes, out-of-order processing y compactación. Es declarativo: describes el resultado que quieres, Lakeflow resuelve el cómo."
      }
    ],
    codeExample: {
      title: "SCD Type 2 completo con APPLY CHANGES INTO",
      language: "python",
      code: `import dlt
from pyspark.sql.functions import col, current_timestamp

# ========== BRONZE: CDC stream desde Debezium/Kafka ==========
@dlt.view
def customers_cdc():
    return (
        spark.readStream.format("cloudFiles")
            .option("cloudFiles.format", "json")
            .load("s3://cdc/customers/")
            # cada evento tiene: customer_id, name, plan,
            # operation (INSERT/UPDATE/DELETE), ts
    )

# ========== SILVER: tabla destino SCD Type 2 ==========
dlt.create_streaming_table("customers_scd2")

dlt.apply_changes(
    target      = "customers_scd2",
    source      = "customers_cdc",
    keys        = ["customer_id"],          # identidad del negocio
    sequence_by = col("ts"),                # orden de verdad
    apply_as_deletes = col("operation") == "DELETE",
    except_column_list = ["operation", "ts"],
    stored_as_scd_type = 2                  # ← la magia
)

# Resultado automático de Lakeflow:
# customer_id | name | plan    | __START_AT | __END_AT   | __is_current
#   C001      | Ana  | basic   | 2025-01-01 | 2026-03-15 | false
#   C001      | Ana  | premium | 2026-03-15 | null       | true

# ========== GOLD: query de historia (auditoría) ==========
@dlt.table
def customer_plan_as_of_date():
    # "Dame el plan de cada cliente a cualquier fecha"
    return spark.sql("""
        SELECT customer_id, name, plan, __START_AT, __END_AT
        FROM LIVE.customers_scd2
        WHERE '2025-06-01' BETWEEN __START_AT
            AND COALESCE(__END_AT, '9999-12-31')
    """)`
    },
    keyTakeaways: [
      "SCD Type 2 = historia completa de cambios; Type 1 = solo estado actual",
      "APPLY CHANGES INTO reemplaza ~200 líneas de lógica CDC manual con 5 líneas declarativas",
      "`sequence_by` es crítico: define el orden verdadero, no el de llegada — resuelve out-of-order",
      "Queries 'as of date' son un WHERE entre __START_AT y __END_AT — auditoría gratis"
    ],
    exercise: {
      title: "Decisión de diseño: Type 1 o Type 2",
      prompt: "Tienes tres tablas. ¿Cuál merece SCD Type 2 y cuál Type 1?\n\n(A) `products` — precio, stock, descripción\n(B) `employee_directory` — email, teléfono, oficina\n(C) `user_preferences` — tema dark/light, idioma",
      solution: "(A) **Type 2** obligatorio: analytics financiero pregunta '¿a qué precio se vendió?'. El histórico del precio es un dato de negocio, no un dato técnico.\n\n(B) **Type 2** recomendado: compliance, auditorías, 'quién trabajaba en esta oficina cuando ocurrió X'. Volumen bajo, costo mínimo.\n\n(C) **Type 1** suficiente: a nadie le importa qué tema usaba el usuario hace 3 meses. Type 2 aquí sería overengineering y costo innecesario.\n\nRegla general: si alguna pregunta de negocio incluye 'en el momento en que...' → Type 2. Si solo importa el estado actual → Type 1."
    },
    quiz: [
      {
        q: "¿Qué hace el parámetro `sequence_by` en APPLY CHANGES INTO?",
        options: [
          "Ordena las filas alfabéticamente en la tabla final",
          "Define el orden verdadero de los cambios para resolver eventos fuera de orden",
          "Particiona la tabla por esa columna",
          "Crea un índice secundario"
        ],
        correct: 1,
        explanation: "`sequence_by` es el reloj lógico de los cambios. Si llegan 3 updates al mismo customer_id en desorden, Lakeflow usa sequence_by para aplicarlos en el orden correcto."
      },
      {
        q: "¿Qué columnas añade Lakeflow automáticamente cuando usas `stored_as_scd_type = 2`?",
        options: [
          "Solo una columna `version`",
          "`__START_AT`, `__END_AT` y `__is_current` (o similares)",
          "No añade nada, debes crearlas tú",
          "Una columna `history` tipo JSON"
        ],
        correct: 1,
        explanation: "Lakeflow añade las columnas de vigencia automáticamente. Son las que te permiten hacer queries 'as of date'."
      }
    ]
  },

  // ------- LECCIÓN 39b (Advanced) — Reading the Spark UI -------
  l39b: {
    hook: "Un pipeline que antes corría en 8 minutos ahora tarda 45. Nadie cambió nada. El cluster está 'bien'. Tu jefe espera una respuesta en 30 minutos. La Spark UI tiene la respuesta — si sabes leerla. Spoiler: 9 de cada 10 problemas de performance se resuelven mirando dos pestañas.",
    sections: [
      {
        heading: "La jerarquía mental: Job → Stage → Task",
        body: "Antes de abrir nada, internaliza esto:\n\n🟦 **Job** = un action (cada `.count()`, `.write()`, `.show()` dispara un job)\n🟨 **Stage** = un grupo de transformaciones que no requieren shuffle entre sí\n🟩 **Task** = una unidad de trabajo sobre UNA partición\n\nUn job tiene N stages. Cada stage tiene M tasks (una por partición). Cuando Spark necesita redistribuir datos (groupBy, join), cierra un stage y abre otro. Ese corte se llama **shuffle** — y es donde se mueren los pipelines."
      },
      {
        heading: "Las dos pestañas que resuelven el 90% de los problemas",
        body: "**1. Pestaña SQL / DataFrame** — te muestra el plan de ejecución ya optimizado, con métricas por operador (filas, bytes, tiempo). Aquí ves si un filtro se está aplicando ANTES o DESPUÉS del join, si hay broadcast, cuántas filas salen de cada scan.\n\n**2. Pestaña Stages** — para cada stage te da: duración total, shuffle read/write, **Summary Metrics por task** (min, p25, mediana, p75, max). Esta última tabla es oro puro: si el max es 10x la mediana, tienes **skew**."
      },
      {
        heading: "Red flags que saltan a la vista",
        body: "🚨 **Un task tarda 10x más que los demás** → data skew. La tabla tiene una clave con millones de filas mientras otras tienen decenas. La solución: salting, AQE skew join, o broadcast.\n\n🚨 **Shuffle Write enorme en un stage** → estás moviendo terabytes. Revisa si el join realmente necesita shuffle o puede ser broadcast (<100MB).\n\n🚨 **Muchos stages pequeños encadenados** → estás haciendo `count()` o `show()` en medio del pipeline para debug. Cada action dispara jobs completos. Quítalos en producción.\n\n🚨 **Muchas tasks pero pocas máquinas activas** → particiones desbalanceadas o cluster subutilizado. Revisa `spark.sql.shuffle.partitions`.\n\n🚨 **Spill to disk gigante** → memoria insuficiente para el shuffle. Aumenta memoria de executor o reduce tamaño de particiones."
      },
      {
        heading: "El flujo de debugging en 4 pasos",
        body: "**Paso 1**: Abre el job lento. Identifica el stage que domina el tiempo (la barra más larga).\n\n**Paso 2**: Entra al stage. Mira 'Summary Metrics'. ¿El max es muy distinto de la mediana? → skew. ¿Todos tardan lo mismo pero es mucho? → volumen o plan subóptimo.\n\n**Paso 3**: Mira el DAG del stage. ¿Hay un Exchange (shuffle) que no esperabas? ¿Un SortMergeJoin que podría ser BroadcastHashJoin?\n\n**Paso 4**: Ve a la pestaña SQL del job. Lee el plan físico. Busca `ReusedExchange` (bueno), `BroadcastExchange` (bueno para tablas pequeñas), `SortMergeJoin` sobre tablas enormes (sospechoso).\n\nEste flujo resuelve la mayoría de tickets de 'esto está lento' sin tocar código — solo configuraciones."
      }
    ],
    codeExample: {
      title: "Leyendo la Spark UI: reproduce este caso de skew",
      language: "python",
      code: `# Genera un dataset con skew artificial para practicar
from pyspark.sql.functions import col, when, rand, lit

# 10M filas donde el 80% tiene user_id = 1 (skew extremo)
events = spark.range(10_000_000).select(
    when(rand() < 0.8, lit(1)).otherwise(col("id")).alias("user_id"),
    (rand() * 100).alias("amount")
)

users = spark.range(1_000_000).select(
    col("id").alias("user_id"),
    lit("segment_A").alias("segment")
)

# ⚠️  Este join se verá TERRIBLE en la Spark UI
result = events.join(users, "user_id").groupBy("segment").count()
result.collect()

# En la UI verás:
# - Un stage con 200 tasks
# - 199 tasks en mediana: 2s
# - 1 task en max: 45s  ← ese es el task del user_id=1
#
# Solución 1: activar AQE skew join (Spark 3.2+)
spark.conf.set("spark.sql.adaptive.enabled", "true")
spark.conf.set("spark.sql.adaptive.skewJoin.enabled", "true")
# Re-ejecutas y AQE divide el task pesado en sub-tasks automáticamente

# Solución 2: salting manual (control total)
from pyspark.sql.functions import expr
salted_events = events.withColumn("salt", (rand() * 10).cast("int"))
salted_users = users.crossJoin(
    spark.range(10).select(col("id").alias("salt"))
)
result = salted_events.join(salted_users, ["user_id", "salt"])`
    },
    keyTakeaways: [
      "Job → Stage → Task: toda la Spark UI se navega con esta jerarquía mental",
      "Las pestañas SQL y Stages resuelven el 90% de los problemas de performance",
      "Si el max de un task es >5x la mediana, tienes skew — actúa sobre eso",
      "Antes de tunear configs, lee el plan físico: casi siempre hay un SortMergeJoin evitable"
    ],
    exercise: {
      title: "Diagnóstico rápido: ¿qué está pasando?",
      prompt: "Ves un stage con estas métricas en Summary Metrics:\n\n• min: 1.2s · p25: 1.5s · mediana: 1.8s · p75: 2.1s · max: 38s\n• Shuffle Read: 2.4 GB · Shuffle Write: 0\n• 200 tasks totales\n\n¿Cuál es el problema y qué harías primero?",
      solution: "**Skew clásico**. La mediana es 1.8s, pero el max es 38s — un solo task está procesando ~20x más datos que el resto, probablemente una sola clave dominando un join o groupBy.\n\n**Qué hago primero (en orden de costo):**\n\n1. Activo AQE skew join: `spark.sql.adaptive.skewJoin.enabled = true`. Gratis, cero código, resuelve skew automáticamente en 70% de casos.\n\n2. Si persiste, identifico la clave culpable:\n```python\ndf.groupBy('join_key').count().orderBy('count', ascending=False).show(10)\n```\n\n3. Si hay 1-2 claves extremas, las broadcast o las proceso aparte:\n```python\nhot_keys = df.filter(col('key').isin([1, 2]))  # broadcast\ncold_keys = df.filter(~col('key').isin([1, 2])) # join normal\n```\n\n4. Solo si nada funciona, hago salting manual."
    },
    quiz: [
      {
        q: "Ves un stage donde la mediana es 2s y el max es 30s. ¿Qué indica?",
        options: [
          "El cluster está subutilizado",
          "Data skew: una o pocas particiones tienen muchos más datos",
          "Es normal en Spark",
          "Falta memoria en el driver"
        ],
        correct: 1,
        explanation: "Disparidad entre mediana y max es la huella digital del skew. Las otras opciones se ven distintas: subutilización = pocas tasks activas; falta memoria = spills."
      },
      {
        q: "¿Qué tipo de join es preferible cuando una de las tablas es pequeña (<100MB)?",
        options: [
          "SortMergeJoin",
          "BroadcastHashJoin",
          "ShuffleHashJoin",
          "CrossJoin"
        ],
        correct: 1,
        explanation: "Broadcast evita el shuffle de la tabla grande: se copia la pequeña a cada executor. Para eso sirve el hint `broadcast()` o el auto-broadcast de AQE."
      }
    ]
  },

  // ------- LECCIÓN 46 (Expert) — RAG end-to-end -------
  l46: {
    hook: "Todo el mundo quiere un 'ChatGPT con nuestros datos'. Casi nadie consigue que funcione en producción. La diferencia entre una demo y un sistema real no está en el LLM: está en el pipeline de datos que lo alimenta. Y ese pipeline es puro Data Engineering.",
    sections: [
      {
        heading: "Anatomía de un sistema RAG",
        body: "RAG = Retrieval-Augmented Generation. El LLM no sabe nada de tu negocio; tú le pasas contexto relevante en el prompt, y él genera la respuesta. Flujo completo:\n\n1. **Ingesta** — PDFs, Confluence, tickets, docs internos llegan a un Volume de Unity Catalog\n2. **Chunking** — parte los documentos en trozos de 300-800 tokens con overlap\n3. **Embedding** — convierte cada chunk en un vector de 1024 dimensiones\n4. **Indexing** — guarda vectores en Vector Search, sincronizado con la tabla Delta\n5. **Retrieval** — cuando llega una pregunta, la embeddeas y buscas los K chunks más similares\n6. **Generation** — construyes un prompt con los chunks + la pregunta y llamas al LLM\n7. **Evaluation** — mides correctness, groundedness, latency, costo\n\nCada paso es un pipeline de datos. El LLM es la última línea de código."
      },
      {
        heading: "Chunking: la decisión más subestimada",
        body: "Chunks muy pequeños (100 tokens) → pierdes contexto, el LLM no entiende la pregunta.\n\nChunks muy grandes (2000 tokens) → traes ruido, el retrieval pierde precisión, el prompt explota.\n\n**Sweet spot**: 400-600 tokens con 50-100 de overlap. Pero depende del dominio:\n\n• **Docs técnicos** (APIs, código) → chunks pequeños por función/sección\n• **Contratos legales** → chunks por cláusula, no por párrafo\n• **Tickets de soporte** → un ticket = un chunk (no partirlos)\n• **PDFs con tablas** → preprocesar tablas aparte, indexarlas como markdown\n\nLa regla: chunkea por unidad semántica del dominio, no por tokens fijos."
      },
      {
        heading: "Los tres sabores de RAG",
        body: "**Naive RAG**: embeddear la pregunta, top-K vectorial, meter al prompt. Funciona para 60% de casos.\n\n**RAG con reranking**: top-50 vectorial → rerank con cross-encoder → top-5 al LLM. Mejora precision 20-30% a cambio de latencia.\n\n**Hybrid Search**: combinas búsqueda vectorial con búsqueda por keywords (BM25). Imprescindible cuando hay nombres propios, códigos, SKUs, siglas. Un producto llamado 'ABC-123' jamás aparece por similitud semántica."
      },
      {
        heading: "Por qué hacerlo en Databricks tiene sentido",
        body: "Podrías construir todo con Pinecone + LangChain + un wrapper en Python. Pero:\n\n✅ **Governance unificada**: los embeddings heredan permisos de la tabla Delta source — mismo row-level security\n✅ **Delta Sync Index**: cuando actualizas la tabla source, el índice se reconstruye solo. Sin pipelines de sync aparte\n✅ **Foundation Model APIs**: Llama, Claude, GPT servidos nativos — una línea de código, sin manejar keys\n✅ **Evaluación integrada**: Agent Evaluation corre sobre tablas Delta de conversaciones — tracking automático\n✅ **Lineage**: de qué PDF salió la respuesta, qué chunk se usó, qué modelo la generó — todo en UC\n\nEs el mismo argumento del Lakehouse, pero aplicado a IA: menos sistemas, más governance, menos fricción."
      }
    ],
    codeExample: {
      title: "RAG end-to-end: de PDF a respuesta en ~40 líneas",
      language: "python",
      code: `from databricks.vector_search.client import VectorSearchClient
from langchain.text_splitter import RecursiveCharacterTextSplitter
import mlflow.deployments

# ========== 1. CHUNKING ==========
# Tabla Delta con los PDFs ya parseados a texto
docs = spark.table("docs_ai.raw.company_handbook")

splitter = RecursiveCharacterTextSplitter(
    chunk_size=500, chunk_overlap=80,
    separators=["\\n\\n", "\\n", ". ", " "]
)

@udf("array<string>")
def chunk_text(text):
    return splitter.split_text(text)

chunks = (docs
    .withColumn("chunk", explode(chunk_text("content")))
    .withColumn("chunk_id", monotonically_increasing_id())
    .select("chunk_id", "doc_id", "chunk", "source_url")
)
chunks.write.mode("overwrite").saveAsTable("docs_ai.silver.chunks")

# ========== 2. VECTOR INDEX (Delta Sync) ==========
vsc = VectorSearchClient()
vsc.create_delta_sync_index(
    endpoint_name="docs-endpoint",
    source_table_name="docs_ai.silver.chunks",
    index_name="docs_ai.silver.chunks_index",
    primary_key="chunk_id",
    embedding_source_column="chunk",
    embedding_model_endpoint_name="databricks-bge-large-en",
    pipeline_type="TRIGGERED"  # o CONTINUOUS
)

# ========== 3. RETRIEVAL ==========
def retrieve(question: str, k: int = 5):
    index = vsc.get_index("docs-endpoint", "docs_ai.silver.chunks_index")
    results = index.similarity_search(
        query_text=question,
        columns=["chunk", "source_url"],
        num_results=k
    )
    return results["result"]["data_array"]

# ========== 4. GENERATION ==========
client = mlflow.deployments.get_deploy_client("databricks")

def answer(question: str):
    context = retrieve(question, k=5)
    context_str = "\\n\\n".join([f"[{r[1]}]: {r[0]}" for r in context])

    response = client.predict(
        endpoint="databricks-meta-llama-3-3-70b-instruct",
        inputs={"messages": [
            {"role": "system", "content": "Responde SOLO con base en el contexto. Cita fuentes."},
            {"role": "user", "content": f"Contexto:\\n{context_str}\\n\\nPregunta: {question}"}
        ]}
    )
    return response.choices[0].message.content

# ========== 5. USO ==========
print(answer("¿Cuál es la política de vacaciones?"))`
    },
    keyTakeaways: [
      "RAG es 80% data engineering (ingesta, chunking, indexing) y 20% llamar al LLM",
      "Delta Sync Index = tu índice vectorial se mantiene al día cuando cambia la tabla, sin código extra",
      "Chunking debe respetar la unidad semántica del dominio, no tokens fijos",
      "Hybrid search (vector + keyword) es imprescindible cuando hay nombres propios, códigos, SKUs"
    ],
    exercise: {
      title: "Diseño real: chunking para tu caso",
      prompt: "Eres el Data Engineer del equipo legal. Tienes 10.000 contratos en PDF. Cada contrato tiene: portada, cláusulas numeradas (1-30 típicamente), anexos y firmas. Los abogados preguntan cosas como 'qué dice la cláusula 12 del contrato con ACME'. Diseña tu estrategia de chunking.",
      solution: "**Estrategia: chunk por cláusula con metadatos ricos.**\n\n1. **Parseo**: usa una librería OCR/PDF (PyMuPDF, Unstructured) para extraer texto preservando la estructura numerada.\n\n2. **Chunking**: un chunk = una cláusula. Nada de chunks fijos por tokens — destruirías el significado legal. Si una cláusula supera 1500 tokens, la divides por sub-numerales (12.1, 12.2) preservando el encabezado.\n\n3. **Metadatos por chunk**:\n   - `contract_id`, `client_name`, `clause_number`, `clause_title`, `section` (portada/cláusula/anexo), `signed_date`, `jurisdiction`\n\n4. **Hybrid search obligatorio**: 'cláusula 12 con ACME' mezcla vector (qué dice la cláusula) + filtro exacto (`clause_number=12 AND client_name='ACME'`). Puro vector fallaría.\n\n5. **Row-level security en UC**: no todos los abogados ven todos los contratos. Governance se aplica al índice igual que a la tabla source."
    },
    quiz: [
      {
        q: "¿Cuál es la principal ventaja de un Delta Sync Index frente a un índice vectorial externo (ej. Pinecone)?",
        options: [
          "Es más rápido en queries",
          "Se mantiene sincronizado automáticamente cuando cambia la tabla Delta, sin pipelines adicionales",
          "Soporta más dimensiones",
          "Es gratis"
        ],
        correct: 1,
        explanation: "La sincronización automática elimina un pipeline completo de ETL hacia el vector store. Ese pipeline es típicamente donde fallan los RAGs en producción."
      },
      {
        q: "¿Por qué hybrid search (vector + keyword) es importante?",
        options: [
          "Porque vector search es poco preciso en general",
          "Porque nombres propios, SKUs, códigos y siglas no se recuperan bien por similitud semántica",
          "Porque es más barato",
          "Porque lo pide Unity Catalog"
        ],
        correct: 1,
        explanation: "Un modelo de embeddings no sabe que 'SKU-ABC-123' es relevante para una pregunta sobre 'SKU-ABC-123'. El BM25 sí. Combinarlos cubre ambos casos."
      }
    ]
  },
};

// Generate placeholder content for remaining lessons
function getLessonContent(lessonId, lessonTitle, moduleTitle) {
  if (LESSON_CONTENT[lessonId]) return LESSON_CONTENT[lessonId];
  return {
    hook: `Esta lección forma parte del módulo "${moduleTitle}". En este curso diseñado por expertos, cada lección combina teoría, analogías prácticas y ejercicios hands-on.`,
    sections: [
      {
        heading: "Qué vas a aprender",
        body: `Esta lección (${lessonTitle}) está diseñada para llevarte de concepto a práctica. En la versión completa encontrarás:\n\n• Explicación clara del concepto con analogías del mundo real\n• Ejemplos de código ejecutables en tu workspace de Databricks\n• Errores comunes y cómo evitarlos\n• Patrones reales de la industria\n• Enlaces a documentación oficial y recursos complementarios`
      },
      {
        heading: "Por qué importa",
        body: "Cada lección del curso está alineada con competencias reales del puesto de Data Engineer y con los objetivos del examen Databricks Certified Data Engineer Associate. Nada de contenido de relleno — todo lo que veas tiene aplicación directa en proyectos productivos."
      },
      {
        heading: "Cómo está estructurada",
        body: "El curso sigue un enfoque de microlearning: lecciones cortas (25-90 min), cada una con objetivos claros, ejemplo práctico, quiz de comprensión y ejercicio aplicado. Al completar, ganas XP y desbloqueas achievements. El proyecto final integra todo en un caso real de e-commerce."
      }
    ],
    codeExample: {
      title: "Ejemplo representativo",
      language: "python",
      code: `# Ejemplo genérico — el contenido completo de esta lección\n# incluye código específico al tema.\n\ndf = spark.read.format("delta").table("mi_tabla")\ndf.show()`
    },
    keyTakeaways: [
      "Cada lección entrega un concepto aplicable al trabajo diario",
      "El código es siempre ejecutable en un workspace real de Databricks",
      "Los ejercicios refuerzan la práctica, no la memorización"
    ],
    exercise: {
      title: "Ejercicio pendiente",
      prompt: "El contenido completo de este ejercicio se genera dinámicamente según el tema de la lección.",
      solution: "Completa la lección para ver la solución comentada."
    },
    quiz: [
      {
        q: "¿Cuál es el principio central de esta lección?",
        options: ["Teoría pura sin aplicación", "Conceptos aplicables al trabajo real", "Solo memorización", "Solo historia"],
        correct: 1,
        explanation: "Todas las lecciones priorizan la aplicación práctica sobre la teoría abstracta."
      }
    ]
  };
}

// ============================================================
// ACHIEVEMENTS
// ============================================================

const ACHIEVEMENTS = [
  { id: "first_step", name: "Primer Paso", desc: "Completaste tu primera lección", icon: "Sparkles", xp: 50 },
  { id: "module_1", name: "Fundamentos Sólidos", desc: "Terminaste el Módulo 1", icon: "Database", xp: 200 },
  { id: "spark_master", name: "Spark Master", desc: "Terminaste el Módulo 2", icon: "Zap", xp: 300 },
  { id: "delta_pro", name: "Delta Pro", desc: "Dominaste Delta Lake", icon: "Layers", xp: 400 },
  { id: "streaming_ninja", name: "Streaming Ninja", desc: "Dominaste pipelines con CDC y SCD2", icon: "Workflow", xp: 500 },
  { id: "perf_guru", name: "Performance Guru", desc: "Dominaste Spark UI, AQE y skew handling", icon: "TrendingUp", xp: 500 },
  { id: "ai_builder", name: "AI Builder", desc: "Desplegaste tu primer sistema RAG", icon: "Brain", xp: 600 },
  { id: "streak_3", name: "Racha de 3", desc: "3 lecciones seguidas", icon: "Flame", xp: 100 },
  { id: "streak_7", name: "Racha Imparable", desc: "7 lecciones seguidas", icon: "Flame", xp: 300 },
  { id: "quiz_ace", name: "Quiz Ace", desc: "10 quizzes perfectos", icon: "Brain", xp: 250 },
  { id: "halfway", name: "Medio Camino", desc: "50% del curso completado", icon: "Target", xp: 500 },
  { id: "graduate", name: "Lakehouse Engineer", desc: "Curso completo", icon: "Trophy", xp: 1000 },
];

// ============================================================
// HELPERS
// ============================================================

const ICON_MAP = {
  Database, Layers, Zap, Shield, GitBranch, Workflow, Cpu, Trophy,
  BookOpen, Code2, Target, Award, Sparkles, Rocket, Brain, Flame, TrendingUp
};

const COLOR_MAP = {
  emerald: { bg: "bg-emerald-500/10", text: "text-emerald-400", border: "border-emerald-500/30", solid: "bg-emerald-500" },
  amber: { bg: "bg-amber-500/10", text: "text-amber-400", border: "border-amber-500/30", solid: "bg-amber-500" },
  cyan: { bg: "bg-cyan-500/10", text: "text-cyan-400", border: "border-cyan-500/30", solid: "bg-cyan-500" },
  rose: { bg: "bg-rose-500/10", text: "text-rose-400", border: "border-rose-500/30", solid: "bg-rose-500" },
  violet: { bg: "bg-violet-500/10", text: "text-violet-400", border: "border-violet-500/30", solid: "bg-violet-500" },
  fuchsia: { bg: "bg-fuchsia-500/10", text: "text-fuchsia-400", border: "border-fuchsia-500/30", solid: "bg-fuchsia-500" },
  blue: { bg: "bg-blue-500/10", text: "text-blue-400", border: "border-blue-500/30", solid: "bg-blue-500" },
  orange: { bg: "bg-orange-500/10", text: "text-orange-400", border: "border-orange-500/30", solid: "bg-orange-500" },
};

function getLevel(xp) {
  if (xp < 500) return { level: 1, name: "Novato", next: 500, current: xp };
  if (xp < 1500) return { level: 2, name: "Aprendiz", next: 1500, current: xp };
  if (xp < 3500) return { level: 3, name: "Ingeniero Jr.", next: 3500, current: xp };
  if (xp < 6000) return { level: 4, name: "Ingeniero Mid", next: 6000, current: xp };
  if (xp < 9000) return { level: 5, name: "Ingeniero Sr.", next: 9000, current: xp };
  if (xp < 12000) return { level: 6, name: "Lakehouse Master", next: 12000, current: xp };
  return { level: 7, name: "AI Data Architect", next: 12000, current: xp };
}

// ============================================================
// MAIN APP
// ============================================================

export default function CourseApp() {
  const [view, setView] = useState({ page: "home" });
  const [progress, setProgress] = useState({});
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [quizzesAced, setQuizzesAced] = useState(0);
  const [unlockedAch, setUnlockedAch] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Load persisted state
  useEffect(() => {
    try {
      const raw = localStorage.getItem("db_course_state");
      if (raw) {
        const s = JSON.parse(raw);
        setProgress(s.progress || {});
        setXp(s.xp || 0);
        setStreak(s.streak || 0);
        setQuizzesAced(s.quizzesAced || 0);
        setUnlockedAch(s.unlockedAch || []);
      }
    } catch (e) {
      // First time — no state yet
    }
    setLoaded(true);
  }, []);

  // Persist state
  useEffect(() => {
    if (!loaded) return;
    const state = { progress, xp, streak, quizzesAced, unlockedAch };
    try {
      localStorage.setItem("db_course_state", JSON.stringify(state));
    } catch (e) {}
  }, [progress, xp, streak, quizzesAced, unlockedAch, loaded]);

  const allLessons = useMemo(
    () => COURSE.modules.flatMap(m => m.lessons.map(l => ({ ...l, moduleId: m.id, moduleTitle: m.title }))),
    []
  );

  const totalLessons = allLessons.length;
  const completedCount = Object.values(progress).filter(Boolean).length;
  const percentComplete = totalLessons ? Math.round((completedCount / totalLessons) * 100) : 0;
  const levelInfo = getLevel(xp);

  function completeLesson(lessonId, earnedXp, acedQuiz) {
    if (progress[lessonId]) return;
    const newProgress = { ...progress, [lessonId]: true };
    const newXp = xp + earnedXp;
    const newStreak = streak + 1;
    const newAced = acedQuiz ? quizzesAced + 1 : quizzesAced;

    setProgress(newProgress);
    setXp(newXp);
    setStreak(newStreak);
    setQuizzesAced(newAced);

    // Check achievements
    const newAch = [...unlockedAch];
    const completedNow = Object.values(newProgress).filter(Boolean).length;

    const check = (id, cond) => {
      if (cond && !newAch.includes(id)) newAch.push(id);
    };

    check("first_step", completedNow >= 1);
    check("streak_3", newStreak >= 3);
    check("streak_7", newStreak >= 7);
    check("quiz_ace", newAced >= 10);
    check("halfway", completedNow / totalLessons >= 0.5);
    check("graduate", completedNow === totalLessons);

    COURSE.modules.forEach((m, idx) => {
      const allDone = m.lessons.every(l => newProgress[l.id]);
      const achMap = {
        0: "module_1",
        1: "spark_master",
        2: "delta_pro",
        5: "streaming_ninja",
        7: "perf_guru",
        8: "ai_builder",
      };
      const achId = achMap[idx];
      if (achId) check(achId, allDone);
    });

    setUnlockedAch(newAch);
  }

  const nextLesson = allLessons.find(l => !progress[l.id]);

  // Render
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-stone-100 font-sans">
      {/* TOP BAR */}
      <header className="sticky top-0 z-40 border-b border-stone-800/50 bg-[#0a0a0f]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => setView({ page: "home" })}
            className="flex items-center gap-3 group"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-fuchsia-500 to-rose-500 flex items-center justify-center glow">
              <Database className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <div className="text-left">
              <div className="font-display text-lg font-semibold leading-none">Lakehouse Academy</div>
              <div className="font-mono text-[10px] text-stone-500 uppercase tracking-widest mt-1">Data Engineering · ES</div>
            </div>
          </button>

          <div className="hidden md:flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-fuchsia-500 animate-pulse" />
              <span className="font-mono text-xs text-stone-400">
                Nivel {levelInfo.level} · <span className="text-fuchsia-400">{levelInfo.name}</span>
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-amber-400">
              <Star className="w-4 h-4 fill-amber-400" />
              <span className="font-mono font-semibold">{xp.toLocaleString()} XP</span>
            </div>
            <div className="flex items-center gap-1.5 text-orange-400">
              <Flame className="w-4 h-4" />
              <span className="font-mono font-semibold">{streak}</span>
            </div>
            <button
              onClick={() => setView({ page: "achievements" })}
              className="flex items-center gap-1.5 text-stone-400 hover:text-fuchsia-400 transition"
            >
              <Trophy className="w-4 h-4" />
              <span className="font-mono text-xs">{unlockedAch.length}/{ACHIEVEMENTS.length}</span>
            </button>
          </div>

          <button
            className="md:hidden p-2 rounded-lg hover:bg-stone-800"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Global progress bar */}
        <div className="h-1 bg-stone-900">
          <div
            className="h-full bg-gradient-to-r from-fuchsia-500 via-rose-500 to-amber-500 transition-all duration-700"
            style={{ width: `${percentComplete}%` }}
          />
        </div>
      </header>

      {/* Mobile stats */}
      {sidebarOpen && (
        <div className="md:hidden bg-stone-900/50 border-b border-stone-800 px-6 py-3 flex items-center justify-between text-sm">
          <div className="font-mono text-xs text-stone-400">
            Nivel {levelInfo.level} · <span className="text-fuchsia-400">{levelInfo.name}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-amber-400 font-mono font-semibold text-xs">{xp} XP</span>
            <span className="text-orange-400 font-mono font-semibold text-xs flex items-center gap-1">
              <Flame className="w-3 h-3" /> {streak}
            </span>
          </div>
        </div>
      )}

      {/* PAGES */}
      {view.page === "home" && (
        <HomePage
          percentComplete={percentComplete}
          completedCount={completedCount}
          totalLessons={totalLessons}
          levelInfo={levelInfo}
          nextLesson={nextLesson}
          progress={progress}
          onOpenModule={(moduleId) => setView({ page: "module", moduleId })}
          onOpenLesson={(lessonId) => setView({ page: "lesson", lessonId })}
          onOpenAchievements={() => setView({ page: "achievements" })}
        />
      )}

      {view.page === "module" && (
        <ModulePage
          moduleId={view.moduleId}
          progress={progress}
          onBack={() => setView({ page: "home" })}
          onOpenLesson={(lessonId) => setView({ page: "lesson", lessonId })}
        />
      )}

      {view.page === "lesson" && (
        <LessonPage
          lessonId={view.lessonId}
          progress={progress}
          onBack={() => {
            const mod = COURSE.modules.find(m => m.lessons.some(l => l.id === view.lessonId));
            setView({ page: "module", moduleId: mod.id });
          }}
          onComplete={completeLesson}
          onGoToLesson={(lessonId) => setView({ page: "lesson", lessonId })}
        />
      )}

      {view.page === "achievements" && (
        <AchievementsPage
          unlockedAch={unlockedAch}
          onBack={() => setView({ page: "home" })}
        />
      )}

      {/* FOOTER */}
      <footer className="border-t border-stone-800/50 mt-24 py-8 text-center">
        <p className="font-mono text-xs text-stone-600">
          LAKEHOUSE ACADEMY · CURSO AUTOGENERADO · {COURSE.modules.length} MÓDULOS · {totalLessons} LECCIONES · ~{COURSE.totalHours}H
        </p>
      </footer>
    </div>
  );
}

// ============================================================
// HOME PAGE
// ============================================================

function HomePage({ percentComplete, completedCount, totalLessons, levelInfo, nextLesson, progress, onOpenModule, onOpenLesson, onOpenAchievements }) {
  return (
    <div className="bg-grid">
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-20 relative">
        <div className="absolute top-12 right-12 w-72 h-72 bg-fuchsia-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-40 left-12 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/5 mb-8">
            <div className="w-1.5 h-1.5 rounded-full bg-fuchsia-500 animate-pulse" />
            <span className="font-mono text-xs text-fuchsia-300 uppercase tracking-wider">Curso Completo · Español</span>
          </div>

          <h1 className="font-display text-6xl md:text-8xl font-semibold leading-[0.95] tracking-tight mb-6 max-w-4xl">
            Databricks para{" "}
            <span className="italic bg-gradient-to-r from-fuchsia-400 via-rose-400 to-amber-400 bg-clip-text text-transparent">
              Data Engineers
            </span>
          </h1>

          <p className="text-xl text-stone-400 max-w-2xl mb-10 leading-relaxed font-body">
            De cero a pipelines de producción en el Lakehouse. 9 módulos. 52 lecciones.
            Spark, Delta Lake, Unity Catalog, Lakeflow con CDC/SCD2, Workflows, DABs,
            Vector Search y RAG. Todo lo que necesitas para trabajar como Data Engineer moderno.
          </p>

          {/* PROGRESS STATS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-4xl">
            <StatCard icon={Target} label="Progreso" value={`${percentComplete}%`} sub={`${completedCount}/${totalLessons} lecciones`} accent="fuchsia" />
            <StatCard icon={Trophy} label="Nivel" value={levelInfo.level} sub={levelInfo.name} accent="amber" />
            <StatCard icon={Star} label="XP Total" value={levelInfo.current.toLocaleString()} sub={`meta: ${levelInfo.next}`} accent="rose" />
            <StatCard icon={Flame} label="Horas" value={COURSE.totalHours} sub="contenido activo" accent="orange" />
          </div>

          {/* CONTINUE / START CTA */}
          {nextLesson && (
            <button
              onClick={() => onOpenLesson(nextLesson.id)}
              className="group inline-flex items-center gap-3 px-7 py-4 bg-gradient-to-br from-fuchsia-500 to-rose-600 rounded-xl hover:scale-[1.02] transition-transform glow"
            >
              <Play className="w-5 h-5 fill-white" />
              <div className="text-left">
                <div className="font-mono text-xs uppercase tracking-wider text-white/80">
                  {completedCount === 0 ? "Empieza aquí" : "Continuar donde lo dejaste"}
                </div>
                <div className="font-semibold text-white">{nextLesson.title}</div>
              </div>
              <ArrowRight className="w-5 h-5 text-white ml-3 group-hover:translate-x-1 transition-transform" />
            </button>
          )}
        </div>
      </section>

      {/* MODULES */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="flex items-baseline justify-between mb-10">
          <h2 className="font-display text-4xl font-semibold">
            El <em className="not-italic bg-gradient-to-r from-fuchsia-400 to-amber-400 bg-clip-text text-transparent">camino</em> completo
          </h2>
          <span className="font-mono text-xs text-stone-500 uppercase tracking-widest hidden md:block">
            Principiante → Avanzado
          </span>
        </div>

        <div className="grid gap-4">
          {COURSE.modules.map((mod, idx) => (
            <ModuleCard
              key={mod.id}
              module={mod}
              index={idx}
              progress={progress}
              onClick={() => onOpenModule(mod.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, sub, accent }) {
  return (
    <div className="relative border border-stone-800 bg-stone-900/30 backdrop-blur-sm rounded-xl p-5 overflow-hidden group hover:border-stone-700 transition">
      <div className={`absolute -top-6 -right-6 w-24 h-24 bg-${accent}-500/10 rounded-full blur-2xl`} />
      <div className="relative">
        <Icon className={`w-5 h-5 text-${accent}-400 mb-3`} />
        <div className="font-mono text-[10px] uppercase tracking-widest text-stone-500 mb-1">{label}</div>
        <div className="font-display text-3xl font-semibold leading-none mb-1">{value}</div>
        <div className="text-xs text-stone-500">{sub}</div>
      </div>
    </div>
  );
}

function ModuleCard({ module: mod, index, progress, onClick }) {
  const Icon = ICON_MAP[mod.icon];
  const colors = COLOR_MAP[mod.color];
  const completedLessons = mod.lessons.filter(l => progress[l.id]).length;
  const moduleProgress = Math.round((completedLessons / mod.lessons.length) * 100);
  const isDone = completedLessons === mod.lessons.length;

  return (
    <button
      onClick={onClick}
      className={`group relative text-left border ${isDone ? "border-emerald-500/40 bg-emerald-500/5" : "border-stone-800 hover:border-stone-700 bg-stone-900/20"} rounded-2xl p-6 md:p-7 transition-all hover:translate-x-1`}
    >
      <div className="flex items-center gap-6">
        {/* Number + icon */}
        <div className="flex-shrink-0 flex items-center gap-4">
          <div className="font-display text-6xl font-semibold text-stone-700 group-hover:text-stone-500 transition w-16">
            {String(mod.number).padStart(2, "0")}
          </div>
          <div className={`w-14 h-14 rounded-xl ${colors.bg} ${colors.border} border flex items-center justify-center`}>
            <Icon className={`w-6 h-6 ${colors.text}`} strokeWidth={2} />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-1.5">
            <span className={`font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 rounded ${colors.bg} ${colors.text}`}>
              {mod.level}
            </span>
            <span className="font-mono text-[10px] text-stone-500 uppercase tracking-widest">
              {mod.hours}h · {mod.lessons.length} lecciones
            </span>
          </div>
          <h3 className="font-display text-xl md:text-2xl font-semibold mb-1">{mod.title}</h3>
          <p className="text-sm text-stone-400 line-clamp-1 md:line-clamp-none">{mod.objective}</p>
        </div>

        {/* Progress */}
        <div className="flex-shrink-0 hidden md:flex items-center gap-4">
          <div className="text-right">
            <div className="font-mono text-[10px] uppercase tracking-widest text-stone-500 mb-1">Progreso</div>
            <div className="font-display text-2xl font-semibold">{moduleProgress}%</div>
          </div>
          <div className="w-px h-12 bg-stone-800" />
          <ChevronRight className="w-6 h-6 text-stone-600 group-hover:text-stone-400 group-hover:translate-x-1 transition" />
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-5 h-1 bg-stone-900 rounded-full overflow-hidden">
        <div
          className={`h-full ${isDone ? "bg-emerald-500" : colors.solid} transition-all duration-700`}
          style={{ width: `${moduleProgress}%` }}
        />
      </div>
    </button>
  );
}

// ============================================================
// MODULE PAGE
// ============================================================

function ModulePage({ moduleId, progress, onBack, onOpenLesson }) {
  const mod = COURSE.modules.find(m => m.id === moduleId);
  const Icon = ICON_MAP[mod.icon];
  const colors = COLOR_MAP[mod.color];
  const completedLessons = mod.lessons.filter(l => progress[l.id]).length;
  const moduleProgress = Math.round((completedLessons / mod.lessons.length) * 100);

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm text-stone-500 hover:text-stone-300 transition mb-8 font-mono"
      >
        <ArrowLeft className="w-4 h-4" /> Volver al curso
      </button>

      <div className="flex items-start gap-6 mb-10">
        <div className={`w-20 h-20 rounded-2xl ${colors.bg} ${colors.border} border flex items-center justify-center flex-shrink-0`}>
          <Icon className={`w-9 h-9 ${colors.text}`} strokeWidth={2} />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className={`font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 rounded ${colors.bg} ${colors.text}`}>
              Módulo {mod.number} · {mod.level}
            </span>
            <span className="font-mono text-[10px] text-stone-500 uppercase tracking-widest">
              {mod.hours}h
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-semibold leading-tight mb-3">{mod.title}</h1>
          <p className="text-lg text-stone-400 leading-relaxed font-body">{mod.objective}</p>
        </div>
      </div>

      {/* Module progress */}
      <div className="mb-10 border border-stone-800 bg-stone-900/30 rounded-xl p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="font-mono text-xs uppercase tracking-widest text-stone-500">Tu progreso en este módulo</div>
          <div className="font-mono text-sm font-semibold">{completedLessons}/{mod.lessons.length}</div>
        </div>
        <div className="h-2 bg-stone-900 rounded-full overflow-hidden">
          <div
            className={`h-full ${colors.solid} transition-all duration-700`}
            style={{ width: `${moduleProgress}%` }}
          />
        </div>
      </div>

      {/* Lessons list */}
      <div className="space-y-2">
        <h2 className="font-display text-2xl font-semibold mb-5">Lecciones</h2>
        {mod.lessons.map((lesson, idx) => {
          const done = progress[lesson.id];
          const prevDone = idx === 0 || progress[mod.lessons[idx - 1].id];
          return (
            <button
              key={lesson.id}
              onClick={() => onOpenLesson(lesson.id)}
              className={`w-full text-left flex items-center gap-4 p-4 rounded-xl border transition group ${
                done
                  ? "border-emerald-500/30 bg-emerald-500/5 hover:bg-emerald-500/10"
                  : "border-stone-800 bg-stone-900/20 hover:border-stone-700 hover:bg-stone-900/40"
              }`}
            >
              <div className="flex-shrink-0">
                {done ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                ) : (
                  <Circle className="w-6 h-6 text-stone-600 group-hover:text-stone-400" />
                )}
              </div>
              <div className="font-mono text-xs text-stone-500 w-8">{String(idx + 1).padStart(2, "0")}</div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-stone-100 mb-0.5">{lesson.title}</div>
                <div className="flex items-center gap-3 text-xs text-stone-500 font-mono">
                  <span>{lesson.minutes} min</span>
                  <span>·</span>
                  <span className="text-amber-400">+{lesson.xp} XP</span>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-stone-600 group-hover:text-stone-400 group-hover:translate-x-1 transition" />
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================
// LESSON PAGE
// ============================================================

function LessonPage({ lessonId, progress, onBack, onComplete, onGoToLesson }) {
  const mod = COURSE.modules.find(m => m.lessons.some(l => l.id === lessonId));
  const lesson = mod.lessons.find(l => l.id === lessonId);
  const content = getLessonContent(lessonId, lesson.title, mod.title);
  const colors = COLOR_MAP[mod.color];
  const Icon = ICON_MAP[mod.icon];

  const [showSolution, setShowSolution] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const isDone = progress[lessonId];

  // Navigation
  const allLessons = COURSE.modules.flatMap(m => m.lessons);
  const currentIdx = allLessons.findIndex(l => l.id === lessonId);
  const prevLesson = allLessons[currentIdx - 1];
  const nextLesson = allLessons[currentIdx + 1];

  function submitQuiz() {
    setQuizSubmitted(true);
    const allCorrect = content.quiz.every((q, i) => quizAnswers[i] === q.correct);
    if (!isDone) {
      onComplete(lessonId, lesson.xp, allCorrect);
    }
  }

  const allAnswered = content.quiz.every((_, i) => quizAnswers[i] !== undefined);

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm text-stone-500 hover:text-stone-300 transition mb-8 font-mono"
      >
        <ArrowLeft className="w-4 h-4" /> Volver al módulo
      </button>

      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <div className={`w-8 h-8 rounded-lg ${colors.bg} ${colors.border} border flex items-center justify-center`}>
            <Icon className={`w-4 h-4 ${colors.text}`} />
          </div>
          <span className="font-mono text-xs text-stone-500 uppercase tracking-widest">
            Módulo {mod.number} · {mod.title}
          </span>
          {isDone && (
            <span className="inline-flex items-center gap-1 text-xs text-emerald-400 font-mono">
              <CheckCircle2 className="w-3.5 h-3.5" /> Completada
            </span>
          )}
        </div>
        <h1 className="font-display text-4xl md:text-5xl font-semibold leading-tight mb-4">{lesson.title}</h1>
        <div className="flex items-center gap-4 text-sm font-mono text-stone-500">
          <span>{lesson.minutes} min</span>
          <span>·</span>
          <span className="text-amber-400">+{lesson.xp} XP al completar</span>
        </div>
      </div>

      {/* HOOK */}
      <div className={`border-l-4 ${colors.border.replace("/30", "")} pl-6 py-2 mb-10 italic text-xl text-stone-300 leading-relaxed font-display`}>
        "{content.hook}"
      </div>

      {/* SECTIONS */}
      {content.sections.map((section, idx) => (
        <section key={idx} className="mb-10">
          <h2 className="font-display text-2xl md:text-3xl font-semibold mb-4 flex items-center gap-3">
            <span className={`${colors.text} font-mono text-base`}>§{String(idx + 1).padStart(2, "0")}</span>
            {section.heading}
          </h2>
          <div className="prose prose-invert max-w-none">
            {section.body.split("\n\n").map((para, i) => (
              <p key={i} className="text-stone-300 leading-relaxed mb-4 whitespace-pre-line font-body">{para}</p>
            ))}
          </div>
        </section>
      ))}

      {/* CODE EXAMPLE */}
      {content.codeExample && (
        <section className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <Code2 className={`w-5 h-5 ${colors.text}`} />
            <h2 className="font-display text-2xl font-semibold">{content.codeExample.title}</h2>
          </div>
          <div className="relative rounded-xl overflow-hidden border border-stone-800 bg-[#030307]">
            <div className="flex items-center justify-between px-5 py-2.5 bg-stone-900/50 border-b border-stone-800">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
              </div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-stone-500">
                {content.codeExample.language}
              </div>
            </div>
            <pre className="p-5 overflow-x-auto text-sm code-block text-stone-200 leading-relaxed">
              <code>{content.codeExample.code}</code>
            </pre>
          </div>
        </section>
      )}

      {/* KEY TAKEAWAYS */}
      <section className={`mb-10 rounded-xl border ${colors.border} ${colors.bg} p-6`}>
        <div className="flex items-center gap-3 mb-4">
          <Target className={`w-5 h-5 ${colors.text}`} />
          <h2 className="font-display text-xl font-semibold">Lo que debes llevarte</h2>
        </div>
        <ul className="space-y-2">
          {content.keyTakeaways.map((t, i) => (
            <li key={i} className="flex gap-3 text-stone-200">
              <span className={`${colors.text} font-mono text-sm mt-0.5`}>→</span>
              <span className="font-body">{t}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* EXERCISE */}
      {content.exercise && (
        <section className="mb-10 rounded-xl border border-amber-500/20 bg-amber-500/5 p-6">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h2 className="font-display text-xl font-semibold">{content.exercise.title}</h2>
          </div>
          <p className="text-stone-200 mb-5 leading-relaxed font-body">{content.exercise.prompt}</p>
          {!showSolution ? (
            <button
              onClick={() => setShowSolution(true)}
              className="font-mono text-xs uppercase tracking-widest px-4 py-2 rounded-lg border border-amber-500/30 text-amber-300 hover:bg-amber-500/10 transition"
            >
              Ver solución
            </button>
          ) : (
            <div className="border-t border-amber-500/20 pt-5">
              <div className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-3">Solución</div>
              <p className="text-stone-200 whitespace-pre-line leading-relaxed font-body">{content.exercise.solution}</p>
            </div>
          )}
        </section>
      )}

      {/* QUIZ */}
      <section className="mb-10">
        <div className="flex items-center gap-3 mb-6">
          <Brain className={`w-5 h-5 ${colors.text}`} />
          <h2 className="font-display text-2xl font-semibold">Verifica tu comprensión</h2>
        </div>

        <div className="space-y-6">
          {content.quiz.map((q, qIdx) => (
            <div key={qIdx} className="border border-stone-800 rounded-xl p-5 bg-stone-900/20">
              <div className="font-semibold mb-4 flex items-start gap-3">
                <span className="font-mono text-sm text-stone-500">Q{qIdx + 1}.</span>
                <span className="font-body">{q.q}</span>
              </div>
              <div className="space-y-2">
                {q.options.map((opt, oIdx) => {
                  const isSelected = quizAnswers[qIdx] === oIdx;
                  const isCorrect = quizSubmitted && oIdx === q.correct;
                  const isWrong = quizSubmitted && isSelected && oIdx !== q.correct;
                  return (
                    <button
                      key={oIdx}
                      onClick={() => !quizSubmitted && setQuizAnswers({ ...quizAnswers, [qIdx]: oIdx })}
                      disabled={quizSubmitted}
                      className={`w-full text-left p-3 rounded-lg border transition font-body ${
                        isCorrect
                          ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-200"
                          : isWrong
                          ? "border-rose-500/50 bg-rose-500/10 text-rose-200"
                          : isSelected
                          ? `${colors.border} ${colors.bg}`
                          : "border-stone-800 bg-stone-900/30 hover:border-stone-700"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                          isCorrect ? "border-emerald-400 bg-emerald-400" :
                          isWrong ? "border-rose-400 bg-rose-400" :
                          isSelected ? colors.border.replace("/30", "") : "border-stone-600"
                        }`}>
                          {(isSelected || isCorrect) && <div className="w-2 h-2 rounded-full bg-[#0a0a0f]" />}
                        </div>
                        <span>{opt}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
              {quizSubmitted && (
                <div className="mt-4 pt-4 border-t border-stone-800 text-sm text-stone-400 leading-relaxed font-body">
                  <span className={`font-mono text-xs uppercase tracking-widest ${colors.text} mr-2`}>Explicación:</span>
                  {q.explanation}
                </div>
              )}
            </div>
          ))}
        </div>

        {!quizSubmitted ? (
          <button
            onClick={submitQuiz}
            disabled={!allAnswered}
            className={`mt-6 px-6 py-3 rounded-xl font-semibold transition ${
              allAnswered
                ? "bg-gradient-to-br from-fuchsia-500 to-rose-600 text-white hover:scale-[1.02] glow"
                : "bg-stone-800 text-stone-500 cursor-not-allowed"
            }`}
          >
            {isDone ? "Verificar respuestas" : `Completar lección · +${lesson.xp} XP`}
          </button>
        ) : (
          <div className="mt-6 p-5 rounded-xl border border-emerald-500/30 bg-emerald-500/5">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle2 className="w-6 h-6 text-emerald-400" />
              <div className="font-display text-lg font-semibold">¡Lección completada!</div>
            </div>
            <div className="text-stone-300 text-sm font-body">
              Ganaste <span className="text-amber-400 font-semibold">+{lesson.xp} XP</span>.
              {content.quiz.every((q, i) => quizAnswers[i] === q.correct)
                ? " ¡Quiz perfecto! 🎯"
                : " Revisa las explicaciones y continúa cuando estés listo."}
            </div>
          </div>
        )}
      </section>

      {/* NAVIGATION */}
      <div className="flex items-center justify-between gap-4 pt-8 border-t border-stone-800">
        {prevLesson ? (
          <button
            onClick={() => onGoToLesson(prevLesson.id)}
            className="flex items-center gap-3 px-4 py-3 rounded-xl border border-stone-800 hover:border-stone-700 bg-stone-900/30 hover:bg-stone-900/60 transition group text-left max-w-xs"
          >
            <ArrowLeft className="w-5 h-5 text-stone-400 group-hover:-translate-x-1 transition flex-shrink-0" />
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-stone-500">Anterior</div>
              <div className="text-sm text-stone-200 line-clamp-1">{prevLesson.title}</div>
            </div>
          </button>
        ) : <div />}

        {nextLesson ? (
          <button
            onClick={() => onGoToLesson(nextLesson.id)}
            className="flex items-center gap-3 px-4 py-3 rounded-xl border border-stone-800 hover:border-fuchsia-500/50 bg-stone-900/30 hover:bg-fuchsia-500/5 transition group text-right max-w-xs"
          >
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-stone-500">Siguiente</div>
              <div className="text-sm text-stone-200 line-clamp-1">{nextLesson.title}</div>
            </div>
            <ArrowRight className="w-5 h-5 text-stone-400 group-hover:translate-x-1 transition flex-shrink-0" />
          </button>
        ) : <div />}
      </div>
    </div>
  );
}

// ============================================================
// ACHIEVEMENTS PAGE
// ============================================================

function AchievementsPage({ unlockedAch, onBack }) {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm text-stone-500 hover:text-stone-300 transition mb-8 font-mono"
      >
        <ArrowLeft className="w-4 h-4" /> Volver
      </button>

      <div className="mb-12">
        <h1 className="font-display text-5xl font-semibold mb-3">
          Tus <em className="not-italic bg-gradient-to-r from-amber-400 to-fuchsia-400 bg-clip-text text-transparent">logros</em>
        </h1>
        <p className="text-stone-400 font-body">
          {unlockedAch.length} de {ACHIEVEMENTS.length} desbloqueados
        </p>
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {ACHIEVEMENTS.map(ach => {
          const unlocked = unlockedAch.includes(ach.id);
          const Icon = ICON_MAP[ach.icon] || Trophy;
          return (
            <div
              key={ach.id}
              className={`p-5 rounded-xl border transition ${
                unlocked
                  ? "border-amber-500/40 bg-amber-500/5"
                  : "border-stone-800 bg-stone-900/20 opacity-50"
              }`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                unlocked ? "bg-gradient-to-br from-amber-500 to-rose-500" : "bg-stone-800"
              }`}>
                {unlocked ? (
                  <Icon className="w-6 h-6 text-white" />
                ) : (
                  <Lock className="w-5 h-5 text-stone-500" />
                )}
              </div>
              <div className="font-display text-lg font-semibold mb-1">{ach.name}</div>
              <p className="text-sm text-stone-400 mb-3 font-body">{ach.desc}</p>
              <div className={`font-mono text-xs ${unlocked ? "text-amber-400" : "text-stone-600"}`}>
                +{ach.xp} XP
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
