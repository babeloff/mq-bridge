window.BENCHMARK_DATA = {
  "lastUpdate": 1796050952000,
  "repoUrl": "https://github.com/babeloff/mq-bridge",
  "entries": {
    "Rust Benchmark": [
      {
        "commit": {
          "author": {
            "email": "62469331+marcomq@users.noreply.github.com",
            "name": "Marco Mengelkoch",
            "username": "marcomq"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "59dda56abd07c9771b498a6f85bd6fc65e6cba7d",
          "message": "Merge pull request #105 from marcomq/dev\n\nAdd 3rd party license files",
          "timestamp": "2026-09-04T09:47:02+02:00",
          "tree_id": "edfeb96289964572122d343063af8a1f171213f5",
          "url": "https://github.com/babeloff/mq-bridge/commit/59dda56abd07c9771b498a6f85bd6fc65e6cba7d"
        },
        "date": 1788530580922,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 136153182,
            "range": "± 22246916",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 405205510,
            "range": "± 18557286",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 7614817,
            "range": "± 1083501",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 39163451,
            "range": "± 1845606",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 85882288,
            "range": "± 19451577",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 947492967,
            "range": "± 282438374",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 13578789,
            "range": "± 8633389",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 24440591,
            "range": "± 5056371",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3655681,
            "range": "± 48330",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1823422,
            "range": "± 43781",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 276175,
            "range": "± 24714",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 617184,
            "range": "± 24921",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 405386,
            "range": "± 12101",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1479814,
            "range": "± 22020",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 153859,
            "range": "± 4060",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 33757,
            "range": "± 1412",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 490138,
            "range": "± 23732",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1817409,
            "range": "± 27288",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 224960,
            "range": "± 9096",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 165712,
            "range": "± 7972",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 132783850,
            "range": "± 4056463",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1563399,
            "range": "± 182088",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1668164,
            "range": "± 60195",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 145011,
            "range": "± 18472",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 131988493,
            "range": "± 3721156",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2213710,
            "range": "± 171689",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1731297,
            "range": "± 56139",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 51501,
            "range": "± 7280",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 14749719,
            "range": "± 453898",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14388295,
            "range": "± 289460",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5761256,
            "range": "± 127564",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7445285,
            "range": "± 1376313",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 615569,
            "range": "± 85136",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5655006,
            "range": "± 2225794",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 89039776,
            "range": "± 9015087",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3232291,
            "range": "± 331748",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43366542,
            "range": "± 2993110",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1326972,
            "range": "± 240488",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 88677373,
            "range": "± 13029164",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1059227247,
            "range": "± 170311452",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1228662801,
            "range": "± 41557550",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2760841101,
            "range": "± 26264308",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 179827930,
            "range": "± 8981438",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 312349613,
            "range": "± 10613212",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 65666961,
            "range": "± 70509356",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5917656,
            "range": "± 19203189",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 6843033,
            "range": "± 1737962",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 4552240,
            "range": "± 1070146",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 23348263,
            "range": "± 1646445",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 18663719,
            "range": "± 3772678",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 19321707,
            "range": "± 1039911",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 18052046,
            "range": "± 2289312",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 17548682,
            "range": "± 6269422",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 9001593,
            "range": "± 730251",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 14321005,
            "range": "± 31760149",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 8094194,
            "range": "± 272206",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 71327986,
            "range": "± 2991432",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2192340,
            "range": "± 179319",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 70118858,
            "range": "± 5213410",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 326344,
            "range": "± 21985",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "59dda56abd07c9771b498a6f85bd6fc65e6cba7d",
          "message": "Merge pull request #105 from marcomq/dev\n\nAdd 3rd party license files",
          "timestamp": "2026-09-04T07:47:02Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/59dda56abd07c9771b498a6f85bd6fc65e6cba7d"
        },
        "date": 1788595978171,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 180413048,
            "range": "± 27822463",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 502148024,
            "range": "± 18503768",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10838719,
            "range": "± 1571105",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 56724174,
            "range": "± 3338714",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 72748204,
            "range": "± 664979",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 779466245,
            "range": "± 14379071",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 8786975,
            "range": "± 3805138",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 29299940,
            "range": "± 4773282",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3839625,
            "range": "± 51142",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1753879,
            "range": "± 74164",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 243101,
            "range": "± 286965",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 534873,
            "range": "± 10152",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 363620,
            "range": "± 7910",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1404949,
            "range": "± 56595",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 139693,
            "range": "± 5964",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 41467,
            "range": "± 1871",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 432497,
            "range": "± 10978",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1726981,
            "range": "± 48373",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 180445,
            "range": "± 14957",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 151543,
            "range": "± 4986",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 103574546,
            "range": "± 1125156",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1436102,
            "range": "± 66103",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1367140,
            "range": "± 69306",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 163782,
            "range": "± 18701",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 102498026,
            "range": "± 956400",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1837743,
            "range": "± 30621",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1357622,
            "range": "± 31538",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 60476,
            "range": "± 11379",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 13229960,
            "range": "± 413941",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 12774715,
            "range": "± 239972",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5873105,
            "range": "± 253867",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 5243578,
            "range": "± 2067784",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 482146,
            "range": "± 30444",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5238458,
            "range": "± 3323832",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 80977299,
            "range": "± 11887095",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 2904107,
            "range": "± 293227",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43468650,
            "range": "± 3828384",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1185327,
            "range": "± 149976",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 89286536,
            "range": "± 32148271",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1228784000,
            "range": "± 193821499",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1215950549,
            "range": "± 35864757",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2764484434,
            "range": "± 24596131",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 181021008,
            "range": "± 11492360",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 311302576,
            "range": "± 2909820",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 132368986,
            "range": "± 85320967",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 4838589,
            "range": "± 1699808",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 7980193,
            "range": "± 2102292",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3851266,
            "range": "± 973600",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 23415790,
            "range": "± 1799164",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 18775694,
            "range": "± 4276604",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 19294115,
            "range": "± 840247",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 17980763,
            "range": "± 2127024",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 16123823,
            "range": "± 10290821",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 9219482,
            "range": "± 307881",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 13847021,
            "range": "± 3676425",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 8288217,
            "range": "± 401649",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 67682146,
            "range": "± 5954058",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2171571,
            "range": "± 110868",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 72090548,
            "range": "± 2966849",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 336918,
            "range": "± 14746",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "59dda56abd07c9771b498a6f85bd6fc65e6cba7d",
          "message": "Merge pull request #105 from marcomq/dev\n\nAdd 3rd party license files",
          "timestamp": "2026-09-04T07:47:02Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/59dda56abd07c9771b498a6f85bd6fc65e6cba7d"
        },
        "date": 1788683511763,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 178220207,
            "range": "± 9731858",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 532697341,
            "range": "± 31812686",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 9783255,
            "range": "± 1714145",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 53235419,
            "range": "± 4595663",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 95029727,
            "range": "± 1288485",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 887793604,
            "range": "± 13061117",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 8422344,
            "range": "± 4022716",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 44270416,
            "range": "± 3734117",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3714945,
            "range": "± 67834",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1840007,
            "range": "± 74325",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 317881,
            "range": "± 10790",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 674010,
            "range": "± 18669",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 407748,
            "range": "± 9370",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1483976,
            "range": "± 21038",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 160133,
            "range": "± 5227",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 32042,
            "range": "± 2448",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 501316,
            "range": "± 13498",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1835535,
            "range": "± 30637",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 231419,
            "range": "± 18694",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 178302,
            "range": "± 6527",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 131660988,
            "range": "± 3662978",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1703847,
            "range": "± 256374",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1692861,
            "range": "± 83700",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 162745,
            "range": "± 21890",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 131890448,
            "range": "± 4331232",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2409371,
            "range": "± 143639",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1769351,
            "range": "± 104060",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 57032,
            "range": "± 8018",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 15124040,
            "range": "± 552977",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14742812,
            "range": "± 524911",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5754883,
            "range": "± 273300",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 6220016,
            "range": "± 1694779",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 563553,
            "range": "± 189466",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6191838,
            "range": "± 1557213",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 85876805,
            "range": "± 12225543",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3625927,
            "range": "± 338105",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 41458186,
            "range": "± 6101186",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1480736,
            "range": "± 118600",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 91258676,
            "range": "± 664130136",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1130566460,
            "range": "± 225188834",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1066171341,
            "range": "± 43052720",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2176306651,
            "range": "± 14815859",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 139907551,
            "range": "± 12646695",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 246748733,
            "range": "± 7058071",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 65512521,
            "range": "± 71774053",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 6295151,
            "range": "± 318030258",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 6313330,
            "range": "± 16372148",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 2378145,
            "range": "± 553693",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 18738416,
            "range": "± 3108669",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 15204201,
            "range": "± 2631981",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 15603757,
            "range": "± 2379733",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 14548442,
            "range": "± 954242",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 15009312,
            "range": "± 14517355",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 7205429,
            "range": "± 467506",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 11684022,
            "range": "± 1504955",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 6376207,
            "range": "± 328481",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 61000637,
            "range": "± 12932733",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1750507,
            "range": "± 104162",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 62835905,
            "range": "± 12682881",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 301744,
            "range": "± 21562",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "59dda56abd07c9771b498a6f85bd6fc65e6cba7d",
          "message": "Merge pull request #105 from marcomq/dev\n\nAdd 3rd party license files",
          "timestamp": "2026-09-04T07:47:02Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/59dda56abd07c9771b498a6f85bd6fc65e6cba7d"
        },
        "date": 1788771917603,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 138270278,
            "range": "± 23406038",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 445142054,
            "range": "± 68125232",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 8024159,
            "range": "± 551548",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 43695962,
            "range": "± 4408219",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 170515154,
            "range": "± 54228385",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 968928542,
            "range": "± 442658682",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 10575170,
            "range": "± 21558968",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 33631110,
            "range": "± 22223527",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2991912,
            "range": "± 40740",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1332381,
            "range": "± 105755",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 199433,
            "range": "± 11622",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 424941,
            "range": "± 5645",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 285480,
            "range": "± 4916",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1100163,
            "range": "± 19244",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 113888,
            "range": "± 5151",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 33132,
            "range": "± 4443",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 342957,
            "range": "± 12489",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1361373,
            "range": "± 25255",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 159637,
            "range": "± 23861",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 124654,
            "range": "± 4640",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 83807992,
            "range": "± 911245",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1147707,
            "range": "± 157105",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1113156,
            "range": "± 52628",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 143277,
            "range": "± 14083",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 82928341,
            "range": "± 3218745",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1507409,
            "range": "± 35335",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1141505,
            "range": "± 48713",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 47555,
            "range": "± 7380",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 10182402,
            "range": "± 432809",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 9812170,
            "range": "± 151915",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 4555959,
            "range": "± 190201",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 6260018,
            "range": "± 1806082",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 412301,
            "range": "± 35423",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5524374,
            "range": "± 2585371",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 78531739,
            "range": "± 13722648",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 2441788,
            "range": "± 248465",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 42474508,
            "range": "± 12683126",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 968051,
            "range": "± 98740",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 79379001,
            "range": "± 11737952",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 897762857,
            "range": "± 214431029",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1429781751,
            "range": "± 53071323",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2996315050,
            "range": "± 26906246",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 206688662,
            "range": "± 15116029",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 331958690,
            "range": "± 4432402",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 67776609,
            "range": "± 109029768",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5494679,
            "range": "± 2240700",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 8295052,
            "range": "± 3173524",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 4127758,
            "range": "± 853120",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 25953714,
            "range": "± 1731052",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 21541622,
            "range": "± 3408908",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 23052534,
            "range": "± 1625751",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 21103369,
            "range": "± 2548076",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 18951896,
            "range": "± 15098715",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10391601,
            "range": "± 485049",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 14220850,
            "range": "± 1323721",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 8934487,
            "range": "± 753817",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 68090312,
            "range": "± 14133639",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2140305,
            "range": "± 188900",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 64010627,
            "range": "± 6922799",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 291941,
            "range": "± 34355",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "59dda56abd07c9771b498a6f85bd6fc65e6cba7d",
          "message": "Merge pull request #105 from marcomq/dev\n\nAdd 3rd party license files",
          "timestamp": "2026-09-04T07:47:02Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/59dda56abd07c9771b498a6f85bd6fc65e6cba7d"
        },
        "date": 1788857152317,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 186401790,
            "range": "± 40849429",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 523422001,
            "range": "± 18189232",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 9762231,
            "range": "± 1890280",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 50164775,
            "range": "± 4503965",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 96511115,
            "range": "± 2748576",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 910018045,
            "range": "± 9633069",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 8644253,
            "range": "± 3705741",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 44442080,
            "range": "± 3702334",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2795192,
            "range": "± 27116",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 2241656,
            "range": "± 188454",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 290332,
            "range": "± 13411",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 508839,
            "range": "± 12183",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 551043,
            "range": "± 8606",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 2018101,
            "range": "± 33832",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 173201,
            "range": "± 5360",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 41994,
            "range": "± 2346",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 583569,
            "range": "± 23631",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 2456824,
            "range": "± 35021",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 199169,
            "range": "± 18108",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 162924,
            "range": "± 4851",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 117047026,
            "range": "± 3051087",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1783986,
            "range": "± 87880",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1457783,
            "range": "± 74083",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 193185,
            "range": "± 10841",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 118751198,
            "range": "± 3647307",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2490891,
            "range": "± 110988",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1518904,
            "range": "± 86215",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 66360,
            "range": "± 3213",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 11811642,
            "range": "± 349469",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 10849835,
            "range": "± 134343",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5045329,
            "range": "± 210094",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 8409292,
            "range": "± 2282026",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 549751,
            "range": "± 67714",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 4228140,
            "range": "± 2556071",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 89469187,
            "range": "± 12741506",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3699271,
            "range": "± 494311",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43469895,
            "range": "± 7608816",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1237821,
            "range": "± 130845",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 108219777,
            "range": "± 18027835",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1096252868,
            "range": "± 130061060",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1351429300,
            "range": "± 31222744",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2924518642,
            "range": "± 32294925",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 203678214,
            "range": "± 14960163",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 327756962,
            "range": "± 1805751",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 66910386,
            "range": "± 23325994",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5587745,
            "range": "± 28093246",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 8843776,
            "range": "± 16116067",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 4474271,
            "range": "± 1266318",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 25389574,
            "range": "± 1261827",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 21281405,
            "range": "± 4594895",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 21850261,
            "range": "± 1561883",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 21495348,
            "range": "± 2615279",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 17906526,
            "range": "± 8955852",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10281347,
            "range": "± 692731",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 13902798,
            "range": "± 1527797",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 8678976,
            "range": "± 404150",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 56824558,
            "range": "± 8722704",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2260343,
            "range": "± 143637",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 65619011,
            "range": "± 13278438",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 334991,
            "range": "± 44320",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "62469331+marcomq@users.noreply.github.com",
            "name": "Marco Mengelkoch",
            "username": "marcomq"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T14:15:00+02:00",
          "tree_id": "60898444f48d5a3beae59944f08df9e2dc0ab86f",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1788892605394,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 218402705,
            "range": "± 42167491",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 569853323,
            "range": "± 21549750",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 11140049,
            "range": "± 1094816",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 60299069,
            "range": "± 7755141",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 108200783,
            "range": "± 832227",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 925902214,
            "range": "± 22323990",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9263302,
            "range": "± 6557617",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 29203988,
            "range": "± 3502763",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3953421,
            "range": "± 88053",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1771121,
            "range": "± 34719",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 245222,
            "range": "± 10929",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 563238,
            "range": "± 21148",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 365522,
            "range": "± 12125",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1394226,
            "range": "± 23395",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 142832,
            "range": "± 7018",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 40193,
            "range": "± 11345",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 440515,
            "range": "± 25350",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1738223,
            "range": "± 22540",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 193226,
            "range": "± 46811",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 154662,
            "range": "± 5668",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 106459893,
            "range": "± 1348511",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1470279,
            "range": "± 213703",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1394714,
            "range": "± 55178",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 162585,
            "range": "± 16392",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 105032926,
            "range": "± 7034497",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1945049,
            "range": "± 25453",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1402317,
            "range": "± 38219",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 55732,
            "range": "± 4586",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 13444844,
            "range": "± 432152",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 12816421,
            "range": "± 251710",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 6004076,
            "range": "± 163997",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 8196108,
            "range": "± 1878597",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 516657,
            "range": "± 52505",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6860206,
            "range": "± 2101511",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 87932781,
            "range": "± 11791413",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3046338,
            "range": "± 357404",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 41841255,
            "range": "± 5754576",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1297978,
            "range": "± 91178",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 93215415,
            "range": "± 12537073",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1046122642,
            "range": "± 173734200",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1358940364,
            "range": "± 38365735",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2913995856,
            "range": "± 37152466",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 203051309,
            "range": "± 11119323",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 316606740,
            "range": "± 3708722",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 68345239,
            "range": "± 46469279",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 8423980,
            "range": "± 2914422",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 8154616,
            "range": "± 16576886",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 4144420,
            "range": "± 1224503",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 25561705,
            "range": "± 1441192",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 20860260,
            "range": "± 3549011",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 22214409,
            "range": "± 1865277",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 20061331,
            "range": "± 2921011",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 17755980,
            "range": "± 2818518",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10264335,
            "range": "± 703368",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 13500309,
            "range": "± 1192035",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 9127876,
            "range": "± 714501",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 57740738,
            "range": "± 13890860",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2272653,
            "range": "± 174146",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 63784292,
            "range": "± 6493948",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 346005,
            "range": "± 36005",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1788943625920,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 201828941,
            "range": "± 30560583",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 526011330,
            "range": "± 23277152",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10004728,
            "range": "± 1779389",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 51354206,
            "range": "± 3061595",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 95078623,
            "range": "± 1253413",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 892229593,
            "range": "± 10669121",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 8676068,
            "range": "± 3738098",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 44150494,
            "range": "± 7451824",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3598233,
            "range": "± 49842",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1801673,
            "range": "± 51503",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 299753,
            "range": "± 10197",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 651096,
            "range": "± 23414",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 403588,
            "range": "± 13418",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1493397,
            "range": "± 30236",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 154102,
            "range": "± 4573",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 30681,
            "range": "± 2372",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 477564,
            "range": "± 15609",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1767285,
            "range": "± 15936",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 217693,
            "range": "± 12758",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 166544,
            "range": "± 6468",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 117510845,
            "range": "± 7006018",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1709908,
            "range": "± 170078",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1611766,
            "range": "± 94097",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 155463,
            "range": "± 14921",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 119941711,
            "range": "± 4420647",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2397316,
            "range": "± 151602",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1656239,
            "range": "± 81646",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 55734,
            "range": "± 6464",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 14994211,
            "range": "± 530860",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14680625,
            "range": "± 252157",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5869400,
            "range": "± 208412",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 6859864,
            "range": "± 2738686",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 589483,
            "range": "± 68252",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6077811,
            "range": "± 2962067",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 89654663,
            "range": "± 10771113",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3493853,
            "range": "± 655415",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43782960,
            "range": "± 5910047",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1466326,
            "range": "± 136837",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 90170211,
            "range": "± 18629168",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1121317272,
            "range": "± 185332584",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1388743718,
            "range": "± 50999706",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2964941402,
            "range": "± 30204262",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 206738048,
            "range": "± 2349665",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 329826448,
            "range": "± 2980290",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 72383131,
            "range": "± 33393780",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 8319938,
            "range": "± 2644501",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 7718433,
            "range": "± 21723890",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 4138921,
            "range": "± 919387",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 25343628,
            "range": "± 1637191",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 21227036,
            "range": "± 4161399",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 22805019,
            "range": "± 2024889",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 20264123,
            "range": "± 2402441",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 18955902,
            "range": "± 9369019",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10420730,
            "range": "± 505457",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 13871010,
            "range": "± 1988183",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 9372403,
            "range": "± 673297",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 68893006,
            "range": "± 8308719",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2356944,
            "range": "± 199749",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 67498791,
            "range": "± 12537945",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 346558,
            "range": "± 20961",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1789030211875,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 202254323,
            "range": "± 29487779",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 579494299,
            "range": "± 49973922",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 11170153,
            "range": "± 1044844",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 63000616,
            "range": "± 3511760",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 115558088,
            "range": "± 3126038",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 975214820,
            "range": "± 65456763",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 10541584,
            "range": "± 3965091",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 47493726,
            "range": "± 4753776",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3685113,
            "range": "± 96834",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1785536,
            "range": "± 25529",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 277037,
            "range": "± 19014",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 630359,
            "range": "± 22795",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 393210,
            "range": "± 15639",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1479563,
            "range": "± 15541",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 147758,
            "range": "± 7618",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 32703,
            "range": "± 1774",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 484961,
            "range": "± 33072",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1779840,
            "range": "± 48640",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 221584,
            "range": "± 22185",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 168100,
            "range": "± 3916",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 125936427,
            "range": "± 2940927",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1628569,
            "range": "± 129043",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1677205,
            "range": "± 106100",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 151971,
            "range": "± 24885",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 126384747,
            "range": "± 3022674",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2286730,
            "range": "± 136738",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1696886,
            "range": "± 109644",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 51737,
            "range": "± 9262",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 15063796,
            "range": "± 564782",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14843241,
            "range": "± 362568",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5740891,
            "range": "± 242971",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 6765420,
            "range": "± 2749950",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 606191,
            "range": "± 91201",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 4314024,
            "range": "± 2361568",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 86387986,
            "range": "± 8942701",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3331208,
            "range": "± 285051",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43549939,
            "range": "± 7130809",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1466211,
            "range": "± 73798",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 91202470,
            "range": "± 14083554",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1106218968,
            "range": "± 130944617",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1093816967,
            "range": "± 35104923",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2633910968,
            "range": "± 33408405",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 168032956,
            "range": "± 7194781",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 285774807,
            "range": "± 4156494",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 64540841,
            "range": "± 57564551",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 9057655,
            "range": "± 3655058",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 35464397,
            "range": "± 26792906",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 4368018,
            "range": "± 127043716",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 20021745,
            "range": "± 1441681",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 14891406,
            "range": "± 2220082",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 15092881,
            "range": "± 1193898",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 14230671,
            "range": "± 1338845",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 13263397,
            "range": "± 11981715",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 8117969,
            "range": "± 664860",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 12146083,
            "range": "± 4116193",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 6723154,
            "range": "± 465281",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 50466779,
            "range": "± 8391357",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2131577,
            "range": "± 254913",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 55537453,
            "range": "± 5268212",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 378552,
            "range": "± 35819",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1789116154868,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 206106384,
            "range": "± 33962307",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 562909741,
            "range": "± 18604886",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10537572,
            "range": "± 1205454",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 56346349,
            "range": "± 4766011",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 107649639,
            "range": "± 2368572",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 917047531,
            "range": "± 20121206",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9126543,
            "range": "± 3712701",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 27623111,
            "range": "± 3742149",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3735147,
            "range": "± 73247",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1834714,
            "range": "± 49243",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 291417,
            "range": "± 19506",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 643251,
            "range": "± 25133",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 395934,
            "range": "± 9498",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1495789,
            "range": "± 19300",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 151236,
            "range": "± 3026",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 34475,
            "range": "± 2652",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 494529,
            "range": "± 15733",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1845581,
            "range": "± 29659",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 224262,
            "range": "± 25195",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 169245,
            "range": "± 8113",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 133207989,
            "range": "± 2659814",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1643498,
            "range": "± 169957",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1699457,
            "range": "± 79412",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 152795,
            "range": "± 30039",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 131954018,
            "range": "± 2606656",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2196661,
            "range": "± 130794",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1799027,
            "range": "± 45052",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 58925,
            "range": "± 6867",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 15093441,
            "range": "± 590695",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14758597,
            "range": "± 317974",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5683310,
            "range": "± 281426",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7126279,
            "range": "± 2783461",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 571679,
            "range": "± 93592",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6798271,
            "range": "± 2084197",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 88120505,
            "range": "± 9416986",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3353317,
            "range": "± 383825",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43540642,
            "range": "± 13209610",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1445898,
            "range": "± 179287",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 90609505,
            "range": "± 32290720",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1033781439,
            "range": "± 127281089",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1074574076,
            "range": "± 162902737",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 1700436413,
            "range": "± 36295479",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 107688993,
            "range": "± 12072002",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 192478335,
            "range": "± 2445870",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 60812949,
            "range": "± 64540652",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 4787060,
            "range": "± 2113292",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 7510824,
            "range": "± 15581598",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 2082236,
            "range": "± 538399",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 14328982,
            "range": "± 1181758",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 10878648,
            "range": "± 890452",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 11615599,
            "range": "± 798480",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 10523811,
            "range": "± 1166992",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 10644786,
            "range": "± 1790894",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 5663980,
            "range": "± 300328",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 8969874,
            "range": "± 1262635",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 4594909,
            "range": "± 366699",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 56042085,
            "range": "± 4807829",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1432736,
            "range": "± 106693",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 50802833,
            "range": "± 12540760",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 272835,
            "range": "± 59379",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1789201992769,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 200272947,
            "range": "± 33954562",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 612526451,
            "range": "± 46123129",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10797730,
            "range": "± 910885",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 59498876,
            "range": "± 3514004",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 112391913,
            "range": "± 3228996",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 942811041,
            "range": "± 18839164",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9472384,
            "range": "± 4138266",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 29368379,
            "range": "± 4867226",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3911555,
            "range": "± 126223",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1742315,
            "range": "± 71023",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 242337,
            "range": "± 16460",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 541864,
            "range": "± 7888",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 381714,
            "range": "± 10483",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1406926,
            "range": "± 19286",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 143334,
            "range": "± 7904",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 41134,
            "range": "± 3689",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 443737,
            "range": "± 35144",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1743541,
            "range": "± 12188",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 181149,
            "range": "± 27318",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 154149,
            "range": "± 6700",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 104839172,
            "range": "± 1109756",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1379666,
            "range": "± 69394",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1386652,
            "range": "± 41703",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 142055,
            "range": "± 14117",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 102925837,
            "range": "± 1268450",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1887072,
            "range": "± 41200",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1410723,
            "range": "± 23081",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 53013,
            "range": "± 5492",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 13406052,
            "range": "± 714461",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 12821721,
            "range": "± 386655",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5809059,
            "range": "± 210384",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 6891931,
            "range": "± 1509732",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 489636,
            "range": "± 50620",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5076433,
            "range": "± 1790852",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 84614832,
            "range": "± 9577689",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3194638,
            "range": "± 322598",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43229255,
            "range": "± 3397872",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1203577,
            "range": "± 114683",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 90239994,
            "range": "± 12626108",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1036444412,
            "range": "± 203943196",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1205219522,
            "range": "± 33918642",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2736205940,
            "range": "± 23638771",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 177936834,
            "range": "± 9183605",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 307274795,
            "range": "± 1139739",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 67912214,
            "range": "± 61847060",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 7964459,
            "range": "± 3643214",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 6801281,
            "range": "± 16521651",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 2840975,
            "range": "± 541791",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 24263428,
            "range": "± 1244914",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 18911020,
            "range": "± 3099463",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 19336917,
            "range": "± 1241889",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 18354692,
            "range": "± 2030264",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 17775156,
            "range": "± 10562928",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 9024441,
            "range": "± 424057",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 13416943,
            "range": "± 1593778",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 8222499,
            "range": "± 467909",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 70058949,
            "range": "± 4831234",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2217057,
            "range": "± 185712",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 72115910,
            "range": "± 6487598",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 346813,
            "range": "± 34852",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1789289851198,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 132377168,
            "range": "± 19512872",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 580186827,
            "range": "± 12298251",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10975042,
            "range": "± 723225",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 53615692,
            "range": "± 2328426",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 83997231,
            "range": "± 1851063",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 1023223380,
            "range": "± 98576419",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 8430957,
            "range": "± 3066846",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 26019982,
            "range": "± 4376388",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3680981,
            "range": "± 68938",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1819662,
            "range": "± 51673",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 290309,
            "range": "± 25622",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 630011,
            "range": "± 24926",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 393802,
            "range": "± 6218",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1473553,
            "range": "± 11765",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 153634,
            "range": "± 3491",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 35147,
            "range": "± 2264",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 488133,
            "range": "± 15462",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1819591,
            "range": "± 24484",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 224285,
            "range": "± 27175",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 167977,
            "range": "± 5934",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 129576877,
            "range": "± 4373216",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1629246,
            "range": "± 157652",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1650900,
            "range": "± 77603",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 156134,
            "range": "± 19455",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 131193363,
            "range": "± 2275016",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2194771,
            "range": "± 82249",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1704910,
            "range": "± 106761",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 51640,
            "range": "± 7065",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 15189326,
            "range": "± 871353",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14991375,
            "range": "± 415558",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5634821,
            "range": "± 203739",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7032406,
            "range": "± 1972928",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 575610,
            "range": "± 115048",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6936058,
            "range": "± 1718972",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 94053478,
            "range": "± 13501430",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3289116,
            "range": "± 785171",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43087349,
            "range": "± 12751809",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1400478,
            "range": "± 143361",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 91236043,
            "range": "± 17156356",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1133158210,
            "range": "± 140859353",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1044544199,
            "range": "± 24243626",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2123746307,
            "range": "± 20951999",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 138519197,
            "range": "± 7816881",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 239976602,
            "range": "± 9933130",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 66295545,
            "range": "± 27227294",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 3674443,
            "range": "± 1339180",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 7402215,
            "range": "± 15072547",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3195587,
            "range": "± 1050695",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 18312206,
            "range": "± 1391607",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 14767829,
            "range": "± 2199612",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 15214663,
            "range": "± 1942883",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 13927384,
            "range": "± 1571381",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 13017663,
            "range": "± 7864404",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 7788167,
            "range": "± 669964",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 10967025,
            "range": "± 1497505",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 6449227,
            "range": "± 291910",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 61962517,
            "range": "± 13910754",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1772299,
            "range": "± 95583",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 65003479,
            "range": "± 3537460",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 302048,
            "range": "± 22963",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1789379070188,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 186625026,
            "range": "± 32881646",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 524391845,
            "range": "± 18383497",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 9856624,
            "range": "± 2083389",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 51444996,
            "range": "± 6518076",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 96172457,
            "range": "± 1076346",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 904635212,
            "range": "± 12372821",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 8688113,
            "range": "± 3962091",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 44991683,
            "range": "± 3817105",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2998818,
            "range": "± 46345",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1343635,
            "range": "± 57103",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 215424,
            "range": "± 16304",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 428119,
            "range": "± 10641",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 294359,
            "range": "± 5262",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1084926,
            "range": "± 10586",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 117614,
            "range": "± 6500",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 32691,
            "range": "± 2810",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 345036,
            "range": "± 20131",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1318429,
            "range": "± 13299",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 158892,
            "range": "± 12147",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 126316,
            "range": "± 4801",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 90847431,
            "range": "± 1576276",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1123769,
            "range": "± 84668",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1231548,
            "range": "± 46692",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 146461,
            "range": "± 13283",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 88500478,
            "range": "± 1110795",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1537935,
            "range": "± 28579",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1234382,
            "range": "± 34995",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 47652,
            "range": "± 3818",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 10371381,
            "range": "± 315213",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 9929828,
            "range": "± 81258",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 4576943,
            "range": "± 209505",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 6566649,
            "range": "± 1764641",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 412162,
            "range": "± 33503",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5853367,
            "range": "± 2213698",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 68705790,
            "range": "± 12136481",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 2632153,
            "range": "± 343055",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 42693332,
            "range": "± 2905969",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1004996,
            "range": "± 136480",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 80098876,
            "range": "± 11160507",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 956736425,
            "range": "± 158264408",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1530479747,
            "range": "± 43911789",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 3382394264,
            "range": "± 49549318",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 245007612,
            "range": "± 5453075",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 390663492,
            "range": "± 17896761",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 67875964,
            "range": "± 43054831",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5060361,
            "range": "± 23246877",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 6892049,
            "range": "± 1964864",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 5002585,
            "range": "± 1289333",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 27597231,
            "range": "± 2269599",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 21719082,
            "range": "± 4611697",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 23829301,
            "range": "± 1804260",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 21637838,
            "range": "± 4005461",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 20416737,
            "range": "± 13403354",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 11065037,
            "range": "± 775099",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 15776461,
            "range": "± 29474852",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 9455134,
            "range": "± 733844",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 68645987,
            "range": "± 5283289",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2340799,
            "range": "± 131586",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 68675392,
            "range": "± 9707953",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 358062,
            "range": "± 29395",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1789464220705,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 134187025,
            "range": "± 14184123",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 429254211,
            "range": "± 37842447",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 7394607,
            "range": "± 754527",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 40288311,
            "range": "± 2204714",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 91589461,
            "range": "± 5850342",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 878978619,
            "range": "± 35844593",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 6763593,
            "range": "± 3133560",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 24960735,
            "range": "± 2150650",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2798402,
            "range": "± 56930",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 2241630,
            "range": "± 94476",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 337878,
            "range": "± 12654",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 607468,
            "range": "± 8816",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 516623,
            "range": "± 25213",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1783655,
            "range": "± 28363",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 197882,
            "range": "± 7807",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 49622,
            "range": "± 8152",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 585111,
            "range": "± 12046",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 2178599,
            "range": "± 52903",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 203547,
            "range": "± 14196",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 155194,
            "range": "± 4371",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 98362983,
            "range": "± 1909485",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1879733,
            "range": "± 313505",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1595664,
            "range": "± 137424",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 184658,
            "range": "± 19171",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 96630749,
            "range": "± 1597023",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2386325,
            "range": "± 125755",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1534069,
            "range": "± 81536",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 61979,
            "range": "± 6216",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 11983220,
            "range": "± 499160",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 11286805,
            "range": "± 220180",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 4979866,
            "range": "± 365798",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7208899,
            "range": "± 1832988",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 617984,
            "range": "± 78786",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 4992980,
            "range": "± 1433288",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 83144185,
            "range": "± 8307564",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3952274,
            "range": "± 541840",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43826889,
            "range": "± 3090305",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1644840,
            "range": "± 312343",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 104344727,
            "range": "± 6192418",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 989494428,
            "range": "± 190906956",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1417066356,
            "range": "± 50197540",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 3038831263,
            "range": "± 66068812",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 212630961,
            "range": "± 13188834",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 340667884,
            "range": "± 10951056",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 64945059,
            "range": "± 39088144",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5364180,
            "range": "± 16717966",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 5618686,
            "range": "± 3081497",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 4443507,
            "range": "± 989993",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 26874364,
            "range": "± 2508856",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 21752641,
            "range": "± 4311402",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 23199603,
            "range": "± 1830895",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 21102897,
            "range": "± 1807509",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 17531038,
            "range": "± 3022648",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10551685,
            "range": "± 244431",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 14043758,
            "range": "± 54548321",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 9714459,
            "range": "± 490144",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 62048904,
            "range": "± 7379759",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2403911,
            "range": "± 191431",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 65697244,
            "range": "± 11791588",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 380406,
            "range": "± 37872",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1789550156677,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 203583733,
            "range": "± 12120562",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 571766220,
            "range": "± 41205271",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10136331,
            "range": "± 934438",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 62161980,
            "range": "± 6402431",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 111741903,
            "range": "± 3318719",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 962164311,
            "range": "± 39687097",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9559349,
            "range": "± 3683843",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 30033370,
            "range": "± 4612413",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3041325,
            "range": "± 82010",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1359751,
            "range": "± 25490",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 214991,
            "range": "± 22447",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 433694,
            "range": "± 14649",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 305004,
            "range": "± 5085",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1106805,
            "range": "± 24590",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 117071,
            "range": "± 6649",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 38433,
            "range": "± 4018",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 351701,
            "range": "± 16270",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1361378,
            "range": "± 21315",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 152744,
            "range": "± 20230",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 126925,
            "range": "± 6279",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 82248115,
            "range": "± 1264492",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1139902,
            "range": "± 55911",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1124654,
            "range": "± 41722",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 129054,
            "range": "± 18817",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 82051422,
            "range": "± 1101412",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1566451,
            "range": "± 27969",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1140960,
            "range": "± 40203",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 45809,
            "range": "± 6844",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 10474970,
            "range": "± 172259",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 10006465,
            "range": "± 79790",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 4502162,
            "range": "± 256419",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 6396191,
            "range": "± 1960095",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 397318,
            "range": "± 65981",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6076241,
            "range": "± 1948269",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 75966797,
            "range": "± 11548522",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 2612419,
            "range": "± 294092",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 42764236,
            "range": "± 4500506",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1004324,
            "range": "± 64148",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 83428560,
            "range": "± 2928605",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1011088579,
            "range": "± 101049396",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1324736482,
            "range": "± 33429359",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2897398785,
            "range": "± 32554513",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 201649133,
            "range": "± 9975594",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 316302915,
            "range": "± 4482058",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 67964907,
            "range": "± 82700182",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5341548,
            "range": "± 960990",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 8340056,
            "range": "± 2439337",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 4119665,
            "range": "± 754676",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 26483048,
            "range": "± 1562256",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 20725302,
            "range": "± 3062433",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 22593321,
            "range": "± 1711598",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 19692582,
            "range": "± 2620979",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 18080493,
            "range": "± 15412142",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 9966653,
            "range": "± 450034",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 14697478,
            "range": "± 1845459",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 9344092,
            "range": "± 942760",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 61530733,
            "range": "± 12709508",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2300409,
            "range": "± 174722",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 70482884,
            "range": "± 5991389",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 326994,
            "range": "± 42778",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1789636879440,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 225849473,
            "range": "± 28790687",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 562294490,
            "range": "± 19444385",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10099272,
            "range": "± 2194720",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 58035068,
            "range": "± 10010975",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 106767709,
            "range": "± 2215709",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 908848012,
            "range": "± 8998108",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 8888406,
            "range": "± 3446649",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 27894926,
            "range": "± 3317927",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3005851,
            "range": "± 54602",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1355318,
            "range": "± 62433",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 204582,
            "range": "± 106706",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 453854,
            "range": "± 14515",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 291178,
            "range": "± 6558",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1092913,
            "range": "± 15848",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 119691,
            "range": "± 4157",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 35610,
            "range": "± 2429",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 347697,
            "range": "± 11994",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1354514,
            "range": "± 19365",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 152135,
            "range": "± 17054",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 128512,
            "range": "± 5011",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 84753574,
            "range": "± 902749",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1128027,
            "range": "± 139694",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1206931,
            "range": "± 40610",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 129560,
            "range": "± 15396",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 84585161,
            "range": "± 684624",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1516165,
            "range": "± 34239",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1215594,
            "range": "± 26119",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 50415,
            "range": "± 7110",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 10470769,
            "range": "± 204525",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 9887929,
            "range": "± 234583",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 4338596,
            "range": "± 263915",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7246376,
            "range": "± 1964675",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 417422,
            "range": "± 37562",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 7141140,
            "range": "± 2429591",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 76744384,
            "range": "± 8103396",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 2749900,
            "range": "± 470080",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43196962,
            "range": "± 417601",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1021042,
            "range": "± 480391",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 79556526,
            "range": "± 245919319",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 979123259,
            "range": "± 184686317",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1329367891,
            "range": "± 33523172",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2896000347,
            "range": "± 28290030",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 200916780,
            "range": "± 9126657",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 326147394,
            "range": "± 3070138",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 66186321,
            "range": "± 91313207",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 6157366,
            "range": "± 35428876",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 5976478,
            "range": "± 1575177",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 4877609,
            "range": "± 1009996",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 26413102,
            "range": "± 1449470",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 21547217,
            "range": "± 3938564",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 22647355,
            "range": "± 1509499",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 21208474,
            "range": "± 2374577",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 19314076,
            "range": "± 6370995",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10166296,
            "range": "± 343578",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 14039663,
            "range": "± 1498521",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 9216982,
            "range": "± 598003",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 60426123,
            "range": "± 4391592",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2257359,
            "range": "± 179714",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 67498360,
            "range": "± 12453278",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 373874,
            "range": "± 17753",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1789721881083,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 84520667,
            "range": "± 9359739",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 342479994,
            "range": "± 16322858",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 5577902,
            "range": "± 1350798",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 30467171,
            "range": "± 3055821",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 76705323,
            "range": "± 6225474",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 731630296,
            "range": "± 56769666",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 6376110,
            "range": "± 7118006",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 19098077,
            "range": "± 8451637",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3653295,
            "range": "± 59287",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1821477,
            "range": "± 38053",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 312848,
            "range": "± 17903",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 650180,
            "range": "± 23668",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 410374,
            "range": "± 16624",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1505040,
            "range": "± 16524",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 153609,
            "range": "± 7250",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 33111,
            "range": "± 2216",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 501118,
            "range": "± 19483",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1797995,
            "range": "± 23704",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 223270,
            "range": "± 18985",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 177432,
            "range": "± 5538",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 125218015,
            "range": "± 3692880",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1616880,
            "range": "± 143216",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1702497,
            "range": "± 74470",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 147265,
            "range": "± 21699",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 122846138,
            "range": "± 3634095",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2342948,
            "range": "± 181986",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1775310,
            "range": "± 78919",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 56019,
            "range": "± 8100",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 14968028,
            "range": "± 437824",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14823183,
            "range": "± 220301",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5816890,
            "range": "± 215702",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7649325,
            "range": "± 1815729",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 574694,
            "range": "± 63268",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5722018,
            "range": "± 2295267",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 86144089,
            "range": "± 10101654",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3264277,
            "range": "± 309960",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43627842,
            "range": "± 1413778",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1502111,
            "range": "± 153046",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 91498744,
            "range": "± 15715287",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1143295445,
            "range": "± 89355975",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1083043424,
            "range": "± 61118866",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2104889555,
            "range": "± 24519067",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 136625729,
            "range": "± 2662519",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 239739949,
            "range": "± 2380110",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 60296226,
            "range": "± 21302955",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 7498193,
            "range": "± 317045269",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 4569050,
            "range": "± 2004217",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 2154133,
            "range": "± 234299",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 18506797,
            "range": "± 1595985",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 14332899,
            "range": "± 1943552",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 15030579,
            "range": "± 767558",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 14068305,
            "range": "± 1086602",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 13112855,
            "range": "± 16577598",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 7550579,
            "range": "± 500639",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 11052875,
            "range": "± 28890010",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 6422132,
            "range": "± 338359",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 64732085,
            "range": "± 3747925",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1757511,
            "range": "± 79428",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 62330153,
            "range": "± 6512893",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 312324,
            "range": "± 26907",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1789807336460,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 202740218,
            "range": "± 16495843",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 611557326,
            "range": "± 36987342",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10302729,
            "range": "± 888270",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 60469762,
            "range": "± 5122004",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 111424111,
            "range": "± 3646516",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 955875413,
            "range": "± 49297109",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9630218,
            "range": "± 3837578",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 29580192,
            "range": "± 4146498",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3663259,
            "range": "± 66017",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1793033,
            "range": "± 59548",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 291607,
            "range": "± 10204",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 642789,
            "range": "± 17597",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 397513,
            "range": "± 6786",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1469612,
            "range": "± 25076",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 150895,
            "range": "± 6953",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 31844,
            "range": "± 2961",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 480707,
            "range": "± 18200",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1799545,
            "range": "± 36765",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 221169,
            "range": "± 19420",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 167862,
            "range": "± 4151",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 126989005,
            "range": "± 4808129",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1598360,
            "range": "± 136292",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1716224,
            "range": "± 83333",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 146819,
            "range": "± 19226",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 127709641,
            "range": "± 4834153",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2279530,
            "range": "± 112455",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1775839,
            "range": "± 107011",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 48195,
            "range": "± 9384",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 14968983,
            "range": "± 533444",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14621456,
            "range": "± 394153",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5924209,
            "range": "± 204961",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7461919,
            "range": "± 1772800",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 596664,
            "range": "± 163176",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6906795,
            "range": "± 1979853",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 81429848,
            "range": "± 12339546",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3450755,
            "range": "± 413216",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43487080,
            "range": "± 1467353",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1475798,
            "range": "± 101185",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 90173106,
            "range": "± 18473985",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1068365715,
            "range": "± 119251123",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1081710295,
            "range": "± 53095624",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2166788848,
            "range": "± 26029238",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 140268006,
            "range": "± 8546494",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 245138817,
            "range": "± 3540933",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 61156197,
            "range": "± 67729338",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5995877,
            "range": "± 2736186",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 7962294,
            "range": "± 2651350",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 2216149,
            "range": "± 507366",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 18142632,
            "range": "± 1335487",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 14811245,
            "range": "± 2306471",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 14899601,
            "range": "± 2359266",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 14061162,
            "range": "± 2849168",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 14016473,
            "range": "± 10420106",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 7437400,
            "range": "± 574087",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 10491467,
            "range": "± 1431282",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 6163984,
            "range": "± 326974",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 63053225,
            "range": "± 7637260",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1795883,
            "range": "± 153992",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 65251954,
            "range": "± 5690126",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 334023,
            "range": "± 32180",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1789895687993,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 199851517,
            "range": "± 15717315",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 614934413,
            "range": "± 47902708",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10784291,
            "range": "± 870297",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 60753071,
            "range": "± 8288023",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 112275392,
            "range": "± 2767480",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 964883388,
            "range": "± 47623061",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9723735,
            "range": "± 3144173",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 30318030,
            "range": "± 4823701",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2356348,
            "range": "± 48203",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1602043,
            "range": "± 271360",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 275724,
            "range": "± 55929",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 391752,
            "range": "± 25666",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 534370,
            "range": "± 10790",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1666715,
            "range": "± 122227",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 164858,
            "range": "± 53144",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 47699,
            "range": "± 2594",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 534563,
            "range": "± 22852",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1900787,
            "range": "± 98237",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 184401,
            "range": "± 42169",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 126056,
            "range": "± 7171",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 118845187,
            "range": "± 14390801",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1288168,
            "range": "± 161864",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 4061863,
            "range": "± 922487",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 172565,
            "range": "± 30824",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 110056559,
            "range": "± 4980392",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1856432,
            "range": "± 166586",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 2650780,
            "range": "± 1050920",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 63444,
            "range": "± 14348",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 10112474,
            "range": "± 356855",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 9342160,
            "range": "± 602489",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 3858910,
            "range": "± 245998",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 6975517,
            "range": "± 3020920",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 426742,
            "range": "± 44185",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 4751718,
            "range": "± 1922339",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 83028197,
            "range": "± 10468007",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 2758100,
            "range": "± 310048",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43259829,
            "range": "± 2232217",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 891315,
            "range": "± 186694",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 98972176,
            "range": "± 11758037",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 970778607,
            "range": "± 155724971",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1236081515,
            "range": "± 32993513",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2694248440,
            "range": "± 25901864",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 180469287,
            "range": "± 12402002",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 305215456,
            "range": "± 3830908",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 62182951,
            "range": "± 59453406",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 10248978,
            "range": "± 316484281",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 8671338,
            "range": "± 15122424",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3188359,
            "range": "± 185013",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 23156357,
            "range": "± 835304",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 18885406,
            "range": "± 1900332",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 18305884,
            "range": "± 688383",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 17829538,
            "range": "± 2190004",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 15274843,
            "range": "± 9724304",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 9815013,
            "range": "± 382963",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 12755290,
            "range": "± 1145250",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 8745378,
            "range": "± 1621680",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 48613450,
            "range": "± 9690522",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2777523,
            "range": "± 352417",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 54657037,
            "range": "± 5382184",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 440011,
            "range": "± 64130",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1789983958128,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 205538582,
            "range": "± 44639345",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 571187733,
            "range": "± 40307404",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10643729,
            "range": "± 1196392",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 59068991,
            "range": "± 2727576",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 109785534,
            "range": "± 2021101",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 962219417,
            "range": "± 48580964",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9785761,
            "range": "± 3349201",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 29390317,
            "range": "± 4075575",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3668432,
            "range": "± 53893",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1842782,
            "range": "± 96806",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 292989,
            "range": "± 15475",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 631912,
            "range": "± 19210",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 410773,
            "range": "± 9759",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1474626,
            "range": "± 28680",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 152328,
            "range": "± 7223",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 32556,
            "range": "± 2048",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 485220,
            "range": "± 26140",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1773745,
            "range": "± 35628",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 223084,
            "range": "± 22073",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 170703,
            "range": "± 7862",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 130791827,
            "range": "± 3572912",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1554308,
            "range": "± 119133",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1748903,
            "range": "± 63826",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 163608,
            "range": "± 30244",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 130586523,
            "range": "± 3642006",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2277065,
            "range": "± 182112",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1721792,
            "range": "± 71009",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 58515,
            "range": "± 10344",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 14911925,
            "range": "± 446481",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14555720,
            "range": "± 671365",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5744992,
            "range": "± 222668",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7754578,
            "range": "± 1793711",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 623438,
            "range": "± 86866",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5852822,
            "range": "± 3195524",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 86374272,
            "range": "± 8191125",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3295875,
            "range": "± 737980",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43651147,
            "range": "± 1575081",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1424015,
            "range": "± 160738",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 89113800,
            "range": "± 32497789",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1088033161,
            "range": "± 161474137",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1334953289,
            "range": "± 30605624",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2892302988,
            "range": "± 25548189",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 202234623,
            "range": "± 8662432",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 327563866,
            "range": "± 13280101",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 68714120,
            "range": "± 58471540",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5847286,
            "range": "± 24228446",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 7954381,
            "range": "± 2030512",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 4202480,
            "range": "± 1112441",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 26484763,
            "range": "± 2242306",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 20712877,
            "range": "± 4686832",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 22498696,
            "range": "± 1407347",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 19957688,
            "range": "± 2438904",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 17723806,
            "range": "± 3091077",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10156435,
            "range": "± 452674",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 14451157,
            "range": "± 40811740",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 9090305,
            "range": "± 802026",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 62205117,
            "range": "± 14915226",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2224722,
            "range": "± 204970",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 65133904,
            "range": "± 12588092",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 314130,
            "range": "± 32462",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1790068412905,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 201337016,
            "range": "± 15233905",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 597838984,
            "range": "± 37119677",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10346353,
            "range": "± 1115053",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 63090593,
            "range": "± 9909264",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 110687557,
            "range": "± 3223981",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 957168591,
            "range": "± 46567231",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9389969,
            "range": "± 3999213",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 29796204,
            "range": "± 4506122",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3572663,
            "range": "± 56460",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1842320,
            "range": "± 81173",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 291639,
            "range": "± 18789",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 630264,
            "range": "± 30405",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 393742,
            "range": "± 4221",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1418235,
            "range": "± 18014",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 148145,
            "range": "± 7361",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 29653,
            "range": "± 1385",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 473973,
            "range": "± 9552",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1749718,
            "range": "± 23112",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 210339,
            "range": "± 22888",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 157206,
            "range": "± 4106",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 116887465,
            "range": "± 5244809",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1594499,
            "range": "± 109300",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1614733,
            "range": "± 71761",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 141941,
            "range": "± 12573",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 118758664,
            "range": "± 3563565",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2150183,
            "range": "± 176491",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1633566,
            "range": "± 73320",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 44608,
            "range": "± 5004",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 14638199,
            "range": "± 490870",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14447397,
            "range": "± 258641",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5721454,
            "range": "± 99369",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7058930,
            "range": "± 2965687",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 651768,
            "range": "± 91085",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5742636,
            "range": "± 1801035",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 87828973,
            "range": "± 13749336",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3061861,
            "range": "± 284556",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43364956,
            "range": "± 1939034",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1424193,
            "range": "± 211791",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 87453180,
            "range": "± 3961584",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1104547241,
            "range": "± 172846154",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1235595803,
            "range": "± 41814048",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2959041827,
            "range": "± 32455900",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 192133297,
            "range": "± 7481683",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 325854504,
            "range": "± 7958526",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 69321681,
            "range": "± 99290579",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 9015059,
            "range": "± 32239647",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 9300450,
            "range": "± 25895096",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3443721,
            "range": "± 159363568",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 22687850,
            "range": "± 1177337",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 17224833,
            "range": "± 2224757",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 16019750,
            "range": "± 843776",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 15997787,
            "range": "± 1213202",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 16380622,
            "range": "± 8775489",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 8785521,
            "range": "± 390943",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 12799439,
            "range": "± 1420858",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 7808954,
            "range": "± 1249250",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 44204734,
            "range": "± 13283904",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2475267,
            "range": "± 421083",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 57430629,
            "range": "± 3742640",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 410572,
            "range": "± 38235",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1790154941451,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 199899069,
            "range": "± 41407058",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 575688761,
            "range": "± 38406895",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10605378,
            "range": "± 1522074",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 60338489,
            "range": "± 6029779",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 109124398,
            "range": "± 1372935",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 929119897,
            "range": "± 25137951",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9676950,
            "range": "± 3835955",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 29614716,
            "range": "± 4024446",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3678841,
            "range": "± 55205",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1793023,
            "range": "± 93145",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 293003,
            "range": "± 60546",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 636653,
            "range": "± 21577",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 398592,
            "range": "± 14479",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1462778,
            "range": "± 59765",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 152628,
            "range": "± 4478",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 33973,
            "range": "± 3203",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 479586,
            "range": "± 34123",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1801269,
            "range": "± 23739",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 222049,
            "range": "± 37948",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 169310,
            "range": "± 4816",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 133580246,
            "range": "± 4195265",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1673853,
            "range": "± 101450",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1761083,
            "range": "± 92181",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 153437,
            "range": "± 19167",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 131320556,
            "range": "± 3150291",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2222865,
            "range": "± 104602",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1725304,
            "range": "± 80131",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 48180,
            "range": "± 5930",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 15100412,
            "range": "± 646359",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14770903,
            "range": "± 284359",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5867506,
            "range": "± 232985",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 6083310,
            "range": "± 2711189",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 559419,
            "range": "± 178728",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5679985,
            "range": "± 1881344",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 85552376,
            "range": "± 10467727",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3189764,
            "range": "± 239992",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43301362,
            "range": "± 3243829",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1489203,
            "range": "± 96419",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 90117472,
            "range": "± 7899193",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1221784403,
            "range": "± 186487850",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1416138599,
            "range": "± 37885035",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 3033969012,
            "range": "± 48228449",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 207031215,
            "range": "± 4344307",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 349104331,
            "range": "± 11868614",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 68786721,
            "range": "± 49205194",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5696854,
            "range": "± 13480567",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 6900122,
            "range": "± 15297057",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 4340003,
            "range": "± 1462952",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 26968568,
            "range": "± 1819724",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 22744261,
            "range": "± 4251327",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 23642927,
            "range": "± 2003952",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 21350007,
            "range": "± 1894115",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 18718532,
            "range": "± 2680803",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10554894,
            "range": "± 726836",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 13920459,
            "range": "± 4598676",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 9531980,
            "range": "± 1194416",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 60591327,
            "range": "± 12580900",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2248077,
            "range": "± 103172",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 68195411,
            "range": "± 4090783",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 366476,
            "range": "± 16942",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1790240933783,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 197424457,
            "range": "± 18181608",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 568443807,
            "range": "± 27301188",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10406739,
            "range": "± 901464",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 61743589,
            "range": "± 3307854",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 110855733,
            "range": "± 3217037",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 979707295,
            "range": "± 63783224",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 10130540,
            "range": "± 4444097",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 48969487,
            "range": "± 3916681",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3661015,
            "range": "± 51798",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1785686,
            "range": "± 71556",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 289733,
            "range": "± 17390",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 641898,
            "range": "± 29667",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 395891,
            "range": "± 13163",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1478938,
            "range": "± 16356",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 149304,
            "range": "± 8744",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 32169,
            "range": "± 2089",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 477464,
            "range": "± 15757",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1792819,
            "range": "± 15889",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 219511,
            "range": "± 25097",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 163723,
            "range": "± 9367",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 129304050,
            "range": "± 4533766",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1682404,
            "range": "± 170205",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1602899,
            "range": "± 63391",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 150710,
            "range": "± 36446",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 125681997,
            "range": "± 3349912",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2295297,
            "range": "± 144785",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1724521,
            "range": "± 92691",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 46722,
            "range": "± 6636",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 15058694,
            "range": "± 370898",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14766536,
            "range": "± 420518",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5768525,
            "range": "± 181678",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 5639877,
            "range": "± 3115196",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 598670,
            "range": "± 113547",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 4778177,
            "range": "± 2199280",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 86700693,
            "range": "± 9545048",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3175497,
            "range": "± 311612",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43304780,
            "range": "± 7807946",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1644197,
            "range": "± 142900",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 89133021,
            "range": "± 13421503",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1025155525,
            "range": "± 89554706",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1061866232,
            "range": "± 20158219",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 1820553050,
            "range": "± 45694344",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 114505534,
            "range": "± 2970966",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 201709072,
            "range": "± 3101886",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 64463392,
            "range": "± 13733564",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 4082712,
            "range": "± 1656259",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 7684074,
            "range": "± 20688442",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3096285,
            "range": "± 767517",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 14378999,
            "range": "± 1875048",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 11173525,
            "range": "± 979407",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 11899845,
            "range": "± 1443060",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 10837191,
            "range": "± 1334780",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 11250771,
            "range": "± 9970434",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 6152746,
            "range": "± 255589",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 10249581,
            "range": "± 1402027",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 4851761,
            "range": "± 406551",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 57376489,
            "range": "± 3787283",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1463618,
            "range": "± 102409",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 58870344,
            "range": "± 7049288",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 285294,
            "range": "± 38126",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1790328722577,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 138533841,
            "range": "± 12955239",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 445910205,
            "range": "± 29209618",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 7603010,
            "range": "± 598991",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 40607123,
            "range": "± 3767498",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 104824999,
            "range": "± 79599722",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 813001248,
            "range": "± 90492043",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 14227996,
            "range": "± 10310253",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 34806284,
            "range": "± 18540047",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3897383,
            "range": "± 51407",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1738509,
            "range": "± 118768",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 239618,
            "range": "± 18019",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 535773,
            "range": "± 5090",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 385785,
            "range": "± 8474",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1429721,
            "range": "± 34113",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 140684,
            "range": "± 3469",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 39894,
            "range": "± 4262",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 442230,
            "range": "± 33324",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1757255,
            "range": "± 20013",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 183069,
            "range": "± 17705",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 152033,
            "range": "± 3694",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 104871418,
            "range": "± 1574175",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1448179,
            "range": "± 179115",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1426941,
            "range": "± 651912",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 162230,
            "range": "± 14811",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 105631410,
            "range": "± 1402842",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1968713,
            "range": "± 44603",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1410447,
            "range": "± 28232",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 50411,
            "range": "± 3344",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 13197119,
            "range": "± 431157",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 12797731,
            "range": "± 356118",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 6039883,
            "range": "± 204067",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 5306794,
            "range": "± 2089532",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 474244,
            "range": "± 54500",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 4601692,
            "range": "± 2595040",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 81736495,
            "range": "± 9503655",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 2959195,
            "range": "± 266172",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43221021,
            "range": "± 5107084",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1231550,
            "range": "± 108615",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 90914609,
            "range": "± 62217322",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1180471920,
            "range": "± 142014548",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1386312360,
            "range": "± 46611491",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2986897947,
            "range": "± 29541902",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 205864411,
            "range": "± 3097104",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 330876078,
            "range": "± 11462818",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 84585069,
            "range": "± 83389153",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5875964,
            "range": "± 1811060",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 7019800,
            "range": "± 22103910",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3999662,
            "range": "± 1163656",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 26334662,
            "range": "± 1753792",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 21631889,
            "range": "± 5811331",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 22825125,
            "range": "± 1588161",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 21415722,
            "range": "± 3978171",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 17677710,
            "range": "± 14608946",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10622416,
            "range": "± 650517",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 14235208,
            "range": "± 3182263",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 9044996,
            "range": "± 517337",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 67834743,
            "range": "± 7025060",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2325235,
            "range": "± 164396",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 62339039,
            "range": "± 8871682",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 368934,
            "range": "± 51254",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1790413986757,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 135599791,
            "range": "± 9924049",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 430362358,
            "range": "± 42479761",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 7636213,
            "range": "± 711047",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 40927950,
            "range": "± 5517380",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 139467919,
            "range": "± 134471629",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 1769920447,
            "range": "± 591212467",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 8619156,
            "range": "± 18887240",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 23680677,
            "range": "± 15593666",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3740045,
            "range": "± 51983",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1932181,
            "range": "± 61971",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 301230,
            "range": "± 18615",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 658967,
            "range": "± 20312",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 403802,
            "range": "± 9628",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1514958,
            "range": "± 26277",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 158193,
            "range": "± 13016",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 40167,
            "range": "± 2947",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 489476,
            "range": "± 30022",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1843933,
            "range": "± 30693",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 227693,
            "range": "± 18670",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 176313,
            "range": "± 6081",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 133825755,
            "range": "± 6008522",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1598398,
            "range": "± 177021",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1717496,
            "range": "± 93106",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 154388,
            "range": "± 29634",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 130528000,
            "range": "± 4323461",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2175403,
            "range": "± 110720",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1765703,
            "range": "± 118461",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 60072,
            "range": "± 8153",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 15095001,
            "range": "± 752840",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14854455,
            "range": "± 342691",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5777365,
            "range": "± 83149",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 8301848,
            "range": "± 2103565",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 551177,
            "range": "± 73196",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 4031595,
            "range": "± 1945688",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 86171014,
            "range": "± 10854682",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3366591,
            "range": "± 298718",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43606274,
            "range": "± 2585418",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1436495,
            "range": "± 161061",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 92951113,
            "range": "± 734102",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 996236263,
            "range": "± 155745426",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1309474622,
            "range": "± 38056278",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2914139450,
            "range": "± 27040103",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 199693998,
            "range": "± 4011813",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 319157182,
            "range": "± 3740966",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 65921446,
            "range": "± 43388682",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 8314816,
            "range": "± 317273306",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 8250713,
            "range": "± 1853558",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 2297671,
            "range": "± 951176",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 26108949,
            "range": "± 1669622",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 20476539,
            "range": "± 3675619",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 22279530,
            "range": "± 1402927",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 19721364,
            "range": "± 3444323",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 20146195,
            "range": "± 17289609",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 9901347,
            "range": "± 512541",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 12968626,
            "range": "± 1239980",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 8758222,
            "range": "± 1060364",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 64304062,
            "range": "± 12896105",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2148630,
            "range": "± 191983",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 64144780,
            "range": "± 8847428",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 263173,
            "range": "± 34734",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1790503136581,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 90372670,
            "range": "± 5236343",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 354137533,
            "range": "± 11568911",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 6363815,
            "range": "± 548861",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 33753165,
            "range": "± 2062388",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 56152750,
            "range": "± 4747073",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 671129643,
            "range": "± 32970206",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 5430549,
            "range": "± 6847915",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 24571730,
            "range": "± 5240114",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2270151,
            "range": "± 50816",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1635825,
            "range": "± 153285",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 245143,
            "range": "± 11889",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 387894,
            "range": "± 50675",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 505670,
            "range": "± 9927",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1571725,
            "range": "± 134320",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 170361,
            "range": "± 11753",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 46602,
            "range": "± 2648",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 537573,
            "range": "± 16638",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1787014,
            "range": "± 129171",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 197837,
            "range": "± 55254",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 124709,
            "range": "± 8295",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 109731942,
            "range": "± 11348415",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1271314,
            "range": "± 119610",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 4387010,
            "range": "± 816893",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 169010,
            "range": "± 20643",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 108741242,
            "range": "± 10850994",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1773078,
            "range": "± 186632",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 3499301,
            "range": "± 942515",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 71843,
            "range": "± 8422",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 9795962,
            "range": "± 411726",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 9022851,
            "range": "± 157216",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 3805965,
            "range": "± 170210",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7753860,
            "range": "± 1699892",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 491023,
            "range": "± 95843",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 4180044,
            "range": "± 3489903",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 84752770,
            "range": "± 8823053",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3067814,
            "range": "± 460041",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43432867,
            "range": "± 2487349",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1000955,
            "range": "± 129045",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 99541039,
            "range": "± 23717175",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1054664234,
            "range": "± 194420234",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1414763310,
            "range": "± 73406575",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2956466600,
            "range": "± 38588924",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 214966352,
            "range": "± 5586491",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 341192849,
            "range": "± 12812271",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 77571053,
            "range": "± 96603721",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5944364,
            "range": "± 5352969",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 8668868,
            "range": "± 31845909",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 4420961,
            "range": "± 993605",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 27266835,
            "range": "± 2030696",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 22637141,
            "range": "± 5632819",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 23357918,
            "range": "± 1396823",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 21629978,
            "range": "± 2423413",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 17470147,
            "range": "± 12192309",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10821916,
            "range": "± 489307",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 14488805,
            "range": "± 1491389",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 9358744,
            "range": "± 549342",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 66899519,
            "range": "± 14939630",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2388128,
            "range": "± 115728",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 63433427,
            "range": "± 7284042",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 425092,
            "range": "± 54844",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1790591972136,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 200893739,
            "range": "± 17714465",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 565220972,
            "range": "± 27052463",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10116638,
            "range": "± 2174007",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 58644229,
            "range": "± 4156941",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 108820039,
            "range": "± 3014735",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 942729512,
            "range": "± 35979178",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9360885,
            "range": "± 3522139",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 29341344,
            "range": "± 4048134",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3628887,
            "range": "± 152805",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1848841,
            "range": "± 79745",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 275905,
            "range": "± 23744",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 618995,
            "range": "± 28748",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 387028,
            "range": "± 9505",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1450563,
            "range": "± 16289",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 148476,
            "range": "± 9028",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 31297,
            "range": "± 2226",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 484693,
            "range": "± 17073",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1793502,
            "range": "± 22048",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 215221,
            "range": "± 22330",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 162512,
            "range": "± 6752",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 128276798,
            "range": "± 2597936",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1652444,
            "range": "± 72920",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1746436,
            "range": "± 64441",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 160004,
            "range": "± 15287",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 129120222,
            "range": "± 3510889",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2150999,
            "range": "± 90859",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1699026,
            "range": "± 100884",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 55313,
            "range": "± 7213",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 14848884,
            "range": "± 619577",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14377655,
            "range": "± 447890",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5674960,
            "range": "± 185212",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7235709,
            "range": "± 2241330",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 617807,
            "range": "± 67105",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6631691,
            "range": "± 3790684",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 83443287,
            "range": "± 11547500",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3293708,
            "range": "± 625735",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43420146,
            "range": "± 4458072",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1416843,
            "range": "± 145129",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 88703545,
            "range": "± 1967955",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1142885064,
            "range": "± 133730804",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1402337633,
            "range": "± 56295862",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 3051111457,
            "range": "± 45753616",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 206525189,
            "range": "± 4145183",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 337569818,
            "range": "± 13263019",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 66225808,
            "range": "± 48124262",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5280615,
            "range": "± 55539283",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 8260656,
            "range": "± 1454300",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 4269664,
            "range": "± 1218872",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 25951049,
            "range": "± 1617718",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 20668212,
            "range": "± 3668898",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 22901427,
            "range": "± 1680371",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 20923799,
            "range": "± 2573928",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 17281137,
            "range": "± 2849281",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10289863,
            "range": "± 592805",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 13714056,
            "range": "± 3107037",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 9177269,
            "range": "± 394276",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 60234577,
            "range": "± 8215064",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2300354,
            "range": "± 133690",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 65185578,
            "range": "± 7020809",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 362178,
            "range": "± 19588",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1790678106592,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 135469111,
            "range": "± 15548376",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 438503734,
            "range": "± 33847769",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 7637918,
            "range": "± 503259",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 40213642,
            "range": "± 1713929",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 166461024,
            "range": "± 77742023",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 1359861135,
            "range": "± 599504593",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 12846401,
            "range": "± 19592461",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 40928904,
            "range": "± 24659406",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3678008,
            "range": "± 69434",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1850997,
            "range": "± 125076",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 301890,
            "range": "± 19244",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 627445,
            "range": "± 20210",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 406584,
            "range": "± 16924",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1496249,
            "range": "± 24665",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 153537,
            "range": "± 7248",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 32665,
            "range": "± 929",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 487936,
            "range": "± 18425",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1812621,
            "range": "± 52231",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 223018,
            "range": "± 13848",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 171036,
            "range": "± 3269",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 134782987,
            "range": "± 7475095",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1683859,
            "range": "± 124487",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1750332,
            "range": "± 73975",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 158876,
            "range": "± 26338",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 132057766,
            "range": "± 2882989",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2321006,
            "range": "± 105747",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1698939,
            "range": "± 98435",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 51296,
            "range": "± 27508",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 15206436,
            "range": "± 465564",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14821565,
            "range": "± 276216",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5765086,
            "range": "± 202336",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 8315409,
            "range": "± 1764876",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 552062,
            "range": "± 210876",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5647537,
            "range": "± 2855373",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 90496187,
            "range": "± 10820637",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3600939,
            "range": "± 363289",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43508879,
            "range": "± 2223469",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1478289,
            "range": "± 213890",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 92050746,
            "range": "± 2867595",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1096517666,
            "range": "± 95580196",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1243369944,
            "range": "± 75103772",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2625282880,
            "range": "± 65100548",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 170139350,
            "range": "± 22517467",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 288379369,
            "range": "± 22177253",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 64692647,
            "range": "± 22145868",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 8239579,
            "range": "± 2129831",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 5187918,
            "range": "± 2036801",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3564934,
            "range": "± 1656327",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 22051028,
            "range": "± 2068666",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 17565074,
            "range": "± 3382246",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 17070417,
            "range": "± 895734",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 16935389,
            "range": "± 3529461",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 17598741,
            "range": "± 14129984",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 8432190,
            "range": "± 399255",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 13014774,
            "range": "± 12494082",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 7831598,
            "range": "± 748895",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 70343489,
            "range": "± 4067989",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2135491,
            "range": "± 128504",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 69183757,
            "range": "± 2025918",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 385448,
            "range": "± 26120",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1790764038929,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 205573798,
            "range": "± 48609988",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 574167644,
            "range": "± 27591639",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10701442,
            "range": "± 1073089",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 59638453,
            "range": "± 10360037",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 113131141,
            "range": "± 1789601",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 951531215,
            "range": "± 45455857",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9159625,
            "range": "± 3784815",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 29309041,
            "range": "± 3654462",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2660864,
            "range": "± 40351",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 2112794,
            "range": "± 171373",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 277821,
            "range": "± 11322",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 492181,
            "range": "± 7280",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 516284,
            "range": "± 20901",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1956746,
            "range": "± 49440",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 168972,
            "range": "± 7340",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 42305,
            "range": "± 2910",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 568799,
            "range": "± 20933",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 2336239,
            "range": "± 38323",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 192921,
            "range": "± 16185",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 165433,
            "range": "± 8263",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 112690357,
            "range": "± 2226985",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1648817,
            "range": "± 266657",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1501028,
            "range": "± 80559",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 169107,
            "range": "± 17460",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 113653277,
            "range": "± 5035984",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2367363,
            "range": "± 90843",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1470659,
            "range": "± 121568",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 65011,
            "range": "± 4791",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 11485635,
            "range": "± 382009",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 10515173,
            "range": "± 133654",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 4855919,
            "range": "± 241994",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 6720462,
            "range": "± 1647200",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 522662,
            "range": "± 99494",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5297128,
            "range": "± 2247284",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 85614740,
            "range": "± 10069969",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3312714,
            "range": "± 328488",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43519328,
            "range": "± 4744768",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1202218,
            "range": "± 54980",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 109095278,
            "range": "± 13420848",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1228675196,
            "range": "± 137047308",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1338827460,
            "range": "± 35187799",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2956994347,
            "range": "± 30939448",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 204976035,
            "range": "± 2702325",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 326164904,
            "range": "± 4828141",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 67843697,
            "range": "± 77535644",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 6009050,
            "range": "± 24156189",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 6407697,
            "range": "± 1692151",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 4469954,
            "range": "± 756620",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 27047906,
            "range": "± 2012591",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 21958792,
            "range": "± 4826646",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 22749326,
            "range": "± 1678582",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 20581369,
            "range": "± 1929871",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 17204527,
            "range": "± 2811248",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 9903554,
            "range": "± 361308",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 13577573,
            "range": "± 1808748",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 9010492,
            "range": "± 979466",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 65946349,
            "range": "± 4645251",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2265834,
            "range": "± 177475",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 65204044,
            "range": "± 12391516",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 361435,
            "range": "± 63069",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1790852026324,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 203423833,
            "range": "± 26318808",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 573188976,
            "range": "± 50679087",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10079462,
            "range": "± 1003132",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 59447432,
            "range": "± 4446031",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 110811130,
            "range": "± 1395358",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 956233899,
            "range": "± 37002676",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 10203968,
            "range": "± 4140698",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 31726372,
            "range": "± 3240582",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3710630,
            "range": "± 92412",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1986969,
            "range": "± 96595",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 320804,
            "range": "± 14821",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 691212,
            "range": "± 26027",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 410761,
            "range": "± 10018",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1493355,
            "range": "± 48313",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 163530,
            "range": "± 14695",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 33483,
            "range": "± 2283",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 507574,
            "range": "± 12463",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1823912,
            "range": "± 23922",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 237296,
            "range": "± 20649",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 186607,
            "range": "± 9248",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 129512442,
            "range": "± 6632679",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1774366,
            "range": "± 266947",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1787821,
            "range": "± 74281",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 175958,
            "range": "± 18468",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 130338658,
            "range": "± 3964135",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2469988,
            "range": "± 244529",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1862123,
            "range": "± 64966",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 59456,
            "range": "± 8997",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 14868465,
            "range": "± 431044",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14455409,
            "range": "± 324427",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5841280,
            "range": "± 242685",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 6267795,
            "range": "± 1688154",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 646643,
            "range": "± 105164",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6745075,
            "range": "± 2438839",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 87070343,
            "range": "± 10710682",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3357395,
            "range": "± 392551",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 42808636,
            "range": "± 4570854",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1557888,
            "range": "± 146282",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 93310542,
            "range": "± 6924886",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1052011461,
            "range": "± 168186794",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1058052380,
            "range": "± 137704919",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 1626059904,
            "range": "± 23592704",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 101567255,
            "range": "± 2447826",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 178364433,
            "range": "± 8175484",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 61000681,
            "range": "± 17288140",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 3305146,
            "range": "± 562410",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 5668294,
            "range": "± 2461941",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 2720371,
            "range": "± 651299",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 13069542,
            "range": "± 723645",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 10165288,
            "range": "± 1398367",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 10960665,
            "range": "± 1085663",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 9579711,
            "range": "± 2322123",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 9228771,
            "range": "± 5939846",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 5049344,
            "range": "± 225980",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 7882555,
            "range": "± 1052343",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 3952417,
            "range": "± 253406",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 48852615,
            "range": "± 4653239",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1046247,
            "range": "± 329383",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 54558666,
            "range": "± 9545207",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 128035,
            "range": "± 20505",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1790937230440,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 105921175,
            "range": "± 10691318",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 480714599,
            "range": "± 18987216",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 8452038,
            "range": "± 954460",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 42063562,
            "range": "± 1240049",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 68757878,
            "range": "± 3783256",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 889526054,
            "range": "± 117189902",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 7268455,
            "range": "± 5301578",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 21204150,
            "range": "± 5867780",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2783861,
            "range": "± 30011",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 2143333,
            "range": "± 94438",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 285238,
            "range": "± 17356",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 501272,
            "range": "± 18763",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 534635,
            "range": "± 13501",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1988436,
            "range": "± 43058",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 182540,
            "range": "± 18455",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 42488,
            "range": "± 5566",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 569052,
            "range": "± 13900",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 2445305,
            "range": "± 82257",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 197514,
            "range": "± 26496",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 169806,
            "range": "± 7745",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 117930413,
            "range": "± 3471493",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1793080,
            "range": "± 83017",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1540899,
            "range": "± 43480",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 187135,
            "range": "± 34955",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 117639574,
            "range": "± 3152353",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2462916,
            "range": "± 150954",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1521287,
            "range": "± 60880",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 66858,
            "range": "± 11887",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 11917305,
            "range": "± 592134",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 11020928,
            "range": "± 132009",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 4966777,
            "range": "± 286649",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7354296,
            "range": "± 2073752",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 537968,
            "range": "± 87242",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5248327,
            "range": "± 1862908",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 89914786,
            "range": "± 12437740",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3424976,
            "range": "± 553968",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43656538,
            "range": "± 7769214",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1362920,
            "range": "± 71767",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 109856661,
            "range": "± 5778597",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1183127558,
            "range": "± 124972705",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1341800787,
            "range": "± 43799447",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2889000292,
            "range": "± 25764449",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 200349609,
            "range": "± 8505249",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 326187194,
            "range": "± 4969190",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 81207178,
            "range": "± 79627028",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 6038786,
            "range": "± 843585",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 8303212,
            "range": "± 2039921",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 4495404,
            "range": "± 957280",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 25958061,
            "range": "± 1113292",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 21464277,
            "range": "± 4292088",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 22915138,
            "range": "± 1363469",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 20731610,
            "range": "± 2144113",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 17823644,
            "range": "± 3299744",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10346098,
            "range": "± 397344",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 13744683,
            "range": "± 1406531",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 9601817,
            "range": "± 569811",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 64547541,
            "range": "± 12718487",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2259710,
            "range": "± 173715",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 62946556,
            "range": "± 14553122",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 340552,
            "range": "± 31191",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1791020909193,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 181100049,
            "range": "± 33223526",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 517995918,
            "range": "± 24599368",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 9679068,
            "range": "± 2064309",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 51080019,
            "range": "± 2189535",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 94319322,
            "range": "± 815802",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 884636483,
            "range": "± 9476467",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 8292627,
            "range": "± 4160656",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 44623441,
            "range": "± 3477913",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3732934,
            "range": "± 73428",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1780637,
            "range": "± 52232",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 295442,
            "range": "± 23077",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 618767,
            "range": "± 17764",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 389518,
            "range": "± 11701",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1484714,
            "range": "± 29196",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 152940,
            "range": "± 4939",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 32504,
            "range": "± 2633",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 483078,
            "range": "± 15488",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1819033,
            "range": "± 23252",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 224736,
            "range": "± 28345",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 169727,
            "range": "± 5239",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 128023613,
            "range": "± 2345967",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1578526,
            "range": "± 282341",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1646873,
            "range": "± 59332",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 137507,
            "range": "± 18100",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 126826808,
            "range": "± 4245498",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2272183,
            "range": "± 121098",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1641580,
            "range": "± 77763",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 47398,
            "range": "± 7022",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 14814182,
            "range": "± 509498",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14707970,
            "range": "± 436416",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5818527,
            "range": "± 207673",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 8196103,
            "range": "± 2358932",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 619808,
            "range": "± 85259",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5114795,
            "range": "± 2836942",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 85443003,
            "range": "± 7370352",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3186248,
            "range": "± 274196",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43566671,
            "range": "± 534601",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1429111,
            "range": "± 178405",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 88501536,
            "range": "± 20935802",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1160454243,
            "range": "± 149296769",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1311600971,
            "range": "± 41266813",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2902014644,
            "range": "± 26743968",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 200733005,
            "range": "± 1959677",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 326829783,
            "range": "± 11684639",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 64752465,
            "range": "± 33831666",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 8207046,
            "range": "± 2418614",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 5699254,
            "range": "± 2326031",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 2665120,
            "range": "± 989357",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 25938309,
            "range": "± 1132644",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 20648656,
            "range": "± 4307208",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 22608685,
            "range": "± 1352126",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 20206031,
            "range": "± 3447262",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 17272673,
            "range": "± 11149856",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10185837,
            "range": "± 580072",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 14390863,
            "range": "± 5737780",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 9009649,
            "range": "± 369764",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 58977563,
            "range": "± 15536766",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2088291,
            "range": "± 163397",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 64856012,
            "range": "± 6053709",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 289785,
            "range": "± 26701",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1791110130489,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 201796507,
            "range": "± 30674639",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 596945863,
            "range": "± 44178892",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10573794,
            "range": "± 812238",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 63971732,
            "range": "± 7788364",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 112948186,
            "range": "± 1954644",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 968062290,
            "range": "± 39916471",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 10579040,
            "range": "± 3833213",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 32597138,
            "range": "± 3711894",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3686367,
            "range": "± 63521",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1703644,
            "range": "± 152882",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 304487,
            "range": "± 24805",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 613722,
            "range": "± 19996",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 391704,
            "range": "± 14288",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1464186,
            "range": "± 27655",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 152764,
            "range": "± 7395",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 32283,
            "range": "± 2158",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 485024,
            "range": "± 8120",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1805742,
            "range": "± 23693",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 224645,
            "range": "± 10407",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 174951,
            "range": "± 6363",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 128230271,
            "range": "± 2472790",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1674779,
            "range": "± 107643",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1695660,
            "range": "± 88237",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 147947,
            "range": "± 22258",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 130096865,
            "range": "± 4276958",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2366110,
            "range": "± 132415",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1720676,
            "range": "± 59192",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 51401,
            "range": "± 10316",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 14906754,
            "range": "± 516904",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14596414,
            "range": "± 297394",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5638855,
            "range": "± 233930",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7279077,
            "range": "± 2099475",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 602569,
            "range": "± 86421",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 4871877,
            "range": "± 2334483",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 90207842,
            "range": "± 11301802",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3372458,
            "range": "± 115112",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43269358,
            "range": "± 3549533",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1703813,
            "range": "± 216879",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 90568005,
            "range": "± 36174024",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1033245969,
            "range": "± 163820182",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1053507475,
            "range": "± 52441073",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2135540611,
            "range": "± 13882304",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 136786688,
            "range": "± 1085472",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 237283422,
            "range": "± 2548198",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 61912484,
            "range": "± 29847407",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 6104770,
            "range": "± 1987592",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 4777860,
            "range": "± 2252821",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 2885031,
            "range": "± 158566742",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 18608301,
            "range": "± 1372914",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 14416535,
            "range": "± 1943671",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 15119825,
            "range": "± 2935364",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 13948544,
            "range": "± 964017",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 12635185,
            "range": "± 15373717",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 7637503,
            "range": "± 555408",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 10591441,
            "range": "± 1468318",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 6545558,
            "range": "± 386668",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 64285804,
            "range": "± 15756327",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1723368,
            "range": "± 141451",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 62727655,
            "range": "± 7313468",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 292788,
            "range": "± 35520",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1791199157088,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 86508754,
            "range": "± 6618439",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 346754634,
            "range": "± 16221506",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 6326976,
            "range": "± 705823",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 41041378,
            "range": "± 2693210",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 79238102,
            "range": "± 47330372",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 822751822,
            "range": "± 70257488",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 7010634,
            "range": "± 6523846",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 25445055,
            "range": "± 3713494",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3697619,
            "range": "± 71760",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1997495,
            "range": "± 63184",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 356074,
            "range": "± 25310",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 685653,
            "range": "± 20889",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 408695,
            "range": "± 9049",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1472846,
            "range": "± 21553",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 164279,
            "range": "± 9178",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 36603,
            "range": "± 2360",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 502420,
            "range": "± 19274",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1805796,
            "range": "± 28876",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 229527,
            "range": "± 15669",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 185397,
            "range": "± 9877",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 130417464,
            "range": "± 2294868",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1865111,
            "range": "± 125585",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1776243,
            "range": "± 53963",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 185472,
            "range": "± 21129",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 128499749,
            "range": "± 3993096",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2625682,
            "range": "± 115709",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1744796,
            "range": "± 84273",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 53645,
            "range": "± 6575",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 14796084,
            "range": "± 672510",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14487639,
            "range": "± 431381",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5579119,
            "range": "± 217560",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7647607,
            "range": "± 1948897",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 562131,
            "range": "± 70415",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6195817,
            "range": "± 1958428",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 90629940,
            "range": "± 9811893",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3377483,
            "range": "± 308226",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43732111,
            "range": "± 3279345",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1534023,
            "range": "± 182160",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 92018909,
            "range": "± 8883472",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1125716708,
            "range": "± 108514904",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1070928066,
            "range": "± 97783330",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 1758835623,
            "range": "± 56320782",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 109441311,
            "range": "± 11291622",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 195795094,
            "range": "± 10786718",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 61232589,
            "range": "± 11609272",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 4131519,
            "range": "± 672569",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 6098682,
            "range": "± 2167923",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 2944018,
            "range": "± 561426",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 14291042,
            "range": "± 2197831",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 11127586,
            "range": "± 1048136",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 12044050,
            "range": "± 7310667",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 10747955,
            "range": "± 1153726",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 10116814,
            "range": "± 6843365",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 5937343,
            "range": "± 457492",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 10111872,
            "range": "± 1869491",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 5050005,
            "range": "± 427803",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 55249796,
            "range": "± 16682598",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1537495,
            "range": "± 82700",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 56605610,
            "range": "± 5526858",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 285110,
            "range": "± 5651",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1791285198387,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 82180425,
            "range": "± 7430270",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 328352564,
            "range": "± 9838726",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 5321677,
            "range": "± 856705",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 28296969,
            "range": "± 1190761",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 54854630,
            "range": "± 3520715",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 628346670,
            "range": "± 48471280",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 5507469,
            "range": "± 2681105",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 16637090,
            "range": "± 5943312",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3731853,
            "range": "± 33706",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1830602,
            "range": "± 89365",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 302841,
            "range": "± 24455",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 593775,
            "range": "± 18847",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 390873,
            "range": "± 13150",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1449193,
            "range": "± 25364",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 148973,
            "range": "± 4787",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 33524,
            "range": "± 2001",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 467255,
            "range": "± 27428",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1800277,
            "range": "± 43190",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 219575,
            "range": "± 24648",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 166822,
            "range": "± 2987",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 129192861,
            "range": "± 4104912",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1601245,
            "range": "± 103438",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1665381,
            "range": "± 84745",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 143745,
            "range": "± 22297",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 128055701,
            "range": "± 3159995",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2288850,
            "range": "± 121452",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1729741,
            "range": "± 70604",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 46682,
            "range": "± 8068",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 15263542,
            "range": "± 347457",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14533818,
            "range": "± 593824",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5523672,
            "range": "± 224640",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 5991038,
            "range": "± 1685996",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 602606,
            "range": "± 74048",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6111186,
            "range": "± 2038188",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 83381567,
            "range": "± 10036168",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3310401,
            "range": "± 806224",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43439151,
            "range": "± 438023",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1474238,
            "range": "± 122431",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 89076368,
            "range": "± 26788728",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1105501931,
            "range": "± 180313317",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1464793306,
            "range": "± 37129200",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 3064344758,
            "range": "± 46233983",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 225188396,
            "range": "± 13871437",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 354715214,
            "range": "± 15110655",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 69224271,
            "range": "± 39184385",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 8115991,
            "range": "± 10619271",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 8423736,
            "range": "± 1397892",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 7253378,
            "range": "± 1313425",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 27584485,
            "range": "± 2355310",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 22098399,
            "range": "± 5790847",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 24098496,
            "range": "± 1473272",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 22610013,
            "range": "± 2130613",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 17667063,
            "range": "± 3071097",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10793611,
            "range": "± 741939",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 13812870,
            "range": "± 1442958",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 9596139,
            "range": "± 686248",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 63594294,
            "range": "± 13013572",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2292474,
            "range": "± 110982",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 70340564,
            "range": "± 4262234",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 375566,
            "range": "± 31440",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1791370772675,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 216288581,
            "range": "± 44017249",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 571441134,
            "range": "± 20336990",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10647583,
            "range": "± 1100295",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 60477798,
            "range": "± 6215689",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 110818740,
            "range": "± 1970853",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 946573299,
            "range": "± 40565062",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9800733,
            "range": "± 4348774",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 29459015,
            "range": "± 4184721",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2270698,
            "range": "± 59457",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1013983,
            "range": "± 50762",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 153890,
            "range": "± 12253",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 305310,
            "range": "± 87716",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 253962,
            "range": "± 26902",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 824524,
            "range": "± 24055",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 91304,
            "range": "± 5624",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 20240,
            "range": "± 1899",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 281229,
            "range": "± 10127",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1017157,
            "range": "± 13234",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 121314,
            "range": "± 19560",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 100365,
            "range": "± 14321",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 73771510,
            "range": "± 17613212",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1061640,
            "range": "± 124438",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1026003,
            "range": "± 41388",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 136654,
            "range": "± 12113",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 71704319,
            "range": "± 1787572",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1129802,
            "range": "± 26423",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1064118,
            "range": "± 22648",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 45583,
            "range": "± 4553",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 7559844,
            "range": "± 287906",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 6947193,
            "range": "± 162615",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 3392497,
            "range": "± 134729",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 5797335,
            "range": "± 2031999",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 318662,
            "range": "± 72830",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 4815891,
            "range": "± 1804295",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 72396457,
            "range": "± 8318162",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 1939323,
            "range": "± 361936",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 42442957,
            "range": "± 1855663",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 778715,
            "range": "± 114714",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 73197990,
            "range": "± 1401836068",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 795581178,
            "range": "± 110674614",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1443027482,
            "range": "± 48122017",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 3024833984,
            "range": "± 31067308",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 212781270,
            "range": "± 13682090",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 342204660,
            "range": "± 14370413",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 77782386,
            "range": "± 75433799",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5836417,
            "range": "± 662782",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 8773682,
            "range": "± 20202675",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 5533707,
            "range": "± 1020997",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 26936613,
            "range": "± 2274343",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 21783388,
            "range": "± 3295186",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 23781683,
            "range": "± 1560941",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 21175081,
            "range": "± 2912802",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 19111399,
            "range": "± 12865387",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10625986,
            "range": "± 2060601",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 14161284,
            "range": "± 28207751",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 9664462,
            "range": "± 781571",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 65665981,
            "range": "± 8198964",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2243019,
            "range": "± 96617",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 65976015,
            "range": "± 4698488",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 370110,
            "range": "± 36039",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1791458452777,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 204406553,
            "range": "± 14592348",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 610283713,
            "range": "± 51519467",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10625702,
            "range": "± 876269",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 60332602,
            "range": "± 6137954",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 113290724,
            "range": "± 2144871",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 950779686,
            "range": "± 43846494",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9767816,
            "range": "± 3788607",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 29501403,
            "range": "± 3362266",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3639144,
            "range": "± 64572",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1934503,
            "range": "± 77082",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 363125,
            "range": "± 19203",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 719785,
            "range": "± 32444",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 408188,
            "range": "± 15124",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1523215,
            "range": "± 34608",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 175174,
            "range": "± 7663",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 39174,
            "range": "± 1956",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 489803,
            "range": "± 16203",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1788304,
            "range": "± 30291",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 227169,
            "range": "± 10556",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 179969,
            "range": "± 15862",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 126609078,
            "range": "± 4288901",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1709393,
            "range": "± 209655",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1674268,
            "range": "± 81018",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 150652,
            "range": "± 18574",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 125468842,
            "range": "± 4451225",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2677196,
            "range": "± 169400",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1825649,
            "range": "± 107456",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 56110,
            "range": "± 11797",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 14987195,
            "range": "± 409460",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14613249,
            "range": "± 448108",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5627084,
            "range": "± 171953",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7084745,
            "range": "± 2701510",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 655156,
            "range": "± 110725",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6671063,
            "range": "± 2456547",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 82087860,
            "range": "± 9471733",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3319130,
            "range": "± 546137",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43682308,
            "range": "± 3531497",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1531649,
            "range": "± 187109",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 89109662,
            "range": "± 2161390805",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1172404404,
            "range": "± 158103730",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1367135280,
            "range": "± 78774936",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2997208098,
            "range": "± 39176739",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 203363667,
            "range": "± 8561769",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 321354030,
            "range": "± 5517732",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 66345887,
            "range": "± 56783019",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 8321509,
            "range": "± 2412906",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 7061553,
            "range": "± 2866677",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 4963170,
            "range": "± 1524631",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 24946098,
            "range": "± 1895475",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 20275015,
            "range": "± 2896731",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 22225445,
            "range": "± 923066",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 19573091,
            "range": "± 3727413",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 17516240,
            "range": "± 2486367",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10120705,
            "range": "± 432065",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 13212076,
            "range": "± 28986446",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 8885058,
            "range": "± 1177952",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 65946425,
            "range": "± 4688059",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2132938,
            "range": "± 228526",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 69927709,
            "range": "± 12717172",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 307470,
            "range": "± 42294",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1791544764921,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 201570607,
            "range": "± 15895585",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 604178593,
            "range": "± 44960245",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10857441,
            "range": "± 1303565",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 61000744,
            "range": "± 3466423",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 107682624,
            "range": "± 1495786",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 933355806,
            "range": "± 25397806",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 10331268,
            "range": "± 5282967",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 31050131,
            "range": "± 3957148",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3842977,
            "range": "± 74860",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1693502,
            "range": "± 70496",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 261342,
            "range": "± 12165",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 529509,
            "range": "± 12283",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 362559,
            "range": "± 3561",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1418190,
            "range": "± 29763",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 144025,
            "range": "± 6829",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 43602,
            "range": "± 3987",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 433207,
            "range": "± 23100",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1707449,
            "range": "± 27169",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 189436,
            "range": "± 33869",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 153765,
            "range": "± 9579",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 104544854,
            "range": "± 1294648",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1388708,
            "range": "± 141885",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1415807,
            "range": "± 26135",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 136543,
            "range": "± 11897",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 104004985,
            "range": "± 2753898",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1906203,
            "range": "± 24681",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1451316,
            "range": "± 237831",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 50460,
            "range": "± 8147",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 13301050,
            "range": "± 482428",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 12784696,
            "range": "± 234783",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5763481,
            "range": "± 149806",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7408279,
            "range": "± 1804473",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 477929,
            "range": "± 47789",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5824928,
            "range": "± 2521803",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 79909636,
            "range": "± 9867197",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3215960,
            "range": "± 611511",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 39474487,
            "range": "± 12966300",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1199242,
            "range": "± 120246",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 91498317,
            "range": "± 16286851",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1068758358,
            "range": "± 137350814",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1062922163,
            "range": "± 29662023",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2129780911,
            "range": "± 17068320",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 137338590,
            "range": "± 9837396",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 241412882,
            "range": "± 8158891",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 64490066,
            "range": "± 62399803",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 4414200,
            "range": "± 955932",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 7742591,
            "range": "± 1539137",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 2417108,
            "range": "± 1962774",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 18427322,
            "range": "± 1120773",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 14493500,
            "range": "± 1612750",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 15474241,
            "range": "± 1493566",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 13860963,
            "range": "± 1769732",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 12999772,
            "range": "± 2543138",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 7525018,
            "range": "± 455488",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 11379175,
            "range": "± 20527181",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 6688199,
            "range": "± 404166",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 61071989,
            "range": "± 8856048",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1758693,
            "range": "± 126168",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 65066760,
            "range": "± 2835273",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 291261,
            "range": "± 23886",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1791628616302,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 204039515,
            "range": "± 16474047",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 578994867,
            "range": "± 41755173",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10230261,
            "range": "± 872472",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 57867448,
            "range": "± 4530896",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 112031684,
            "range": "± 1910927",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 950466830,
            "range": "± 25771722",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9887480,
            "range": "± 3724275",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 30249042,
            "range": "± 4042335",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2228116,
            "range": "± 63830",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1057662,
            "range": "± 43593",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 158818,
            "range": "± 12278",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 287948,
            "range": "± 9959",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 242739,
            "range": "± 25296",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 810572,
            "range": "± 28461",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 85344,
            "range": "± 3917",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 18597,
            "range": "± 978",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 271998,
            "range": "± 8911",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1009546,
            "range": "± 15040",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 129867,
            "range": "± 132754",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 96280,
            "range": "± 1664",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 72854670,
            "range": "± 2380247",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1021086,
            "range": "± 174229",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 996465,
            "range": "± 79973",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 119506,
            "range": "± 13643",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 72784420,
            "range": "± 1950367",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1195831,
            "range": "± 89989",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 995154,
            "range": "± 94668",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 41998,
            "range": "± 36436",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 7543570,
            "range": "± 216141",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 7102305,
            "range": "± 191527",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 3842934,
            "range": "± 174331",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 4752651,
            "range": "± 2023352",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 303555,
            "range": "± 50643",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 4573879,
            "range": "± 2419135",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 69429860,
            "range": "± 8352889",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 2073738,
            "range": "± 324118",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 41973764,
            "range": "± 1391100",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 664743,
            "range": "± 52868",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 68995800,
            "range": "± 19277718",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 884370327,
            "range": "± 143418111",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1299196860,
            "range": "± 35779058",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2860745498,
            "range": "± 18374148",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 195453867,
            "range": "± 2668822",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 312531074,
            "range": "± 7633690",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 64010154,
            "range": "± 57573429",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 9695561,
            "range": "± 316779836",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 8009234,
            "range": "± 17263655",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 2378894,
            "range": "± 1000655",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 26098496,
            "range": "± 2018249",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 20702730,
            "range": "± 3815113",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 22604747,
            "range": "± 1628844",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 19359205,
            "range": "± 3002729",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 17413274,
            "range": "± 7327941",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 9607391,
            "range": "± 703485",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 12783275,
            "range": "± 1080606",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 8765316,
            "range": "± 510307",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 60503629,
            "range": "± 11624718",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2039324,
            "range": "± 158632",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 62984319,
            "range": "± 5383513",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 224738,
            "range": "± 27926",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1791715455840,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 200745937,
            "range": "± 31873662",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 571924969,
            "range": "± 43507525",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10356939,
            "range": "± 795589",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 60194867,
            "range": "± 10637039",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 115696420,
            "range": "± 5564129",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 974764786,
            "range": "± 33815535",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9455552,
            "range": "± 4232917",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 36887690,
            "range": "± 3860412",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2917824,
            "range": "± 66297",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1310655,
            "range": "± 79830",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 205623,
            "range": "± 12277",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 405325,
            "range": "± 6533",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 274502,
            "range": "± 7330",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1044567,
            "range": "± 10415",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 114400,
            "range": "± 5097",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 32251,
            "range": "± 3365",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 341459,
            "range": "± 10057",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1315629,
            "range": "± 17695",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 152872,
            "range": "± 15684",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 126175,
            "range": "± 39304",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 82417299,
            "range": "± 10507008",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1137183,
            "range": "± 163481",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1178918,
            "range": "± 497230",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 126310,
            "range": "± 15304",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 82661954,
            "range": "± 1952279",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1503419,
            "range": "± 36262",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1147248,
            "range": "± 21728",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 46214,
            "range": "± 8029",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 10118488,
            "range": "± 299452",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 9759917,
            "range": "± 161945",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 4470624,
            "range": "± 91320",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7752057,
            "range": "± 2295953",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 380832,
            "range": "± 49653",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 4313191,
            "range": "± 1788787",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 79185706,
            "range": "± 12388752",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 2761402,
            "range": "± 677522",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43015421,
            "range": "± 4661012",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 993174,
            "range": "± 65450",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 94428365,
            "range": "± 32087435",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 938585344,
            "range": "± 165733349",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1034937639,
            "range": "± 142137649",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 1749985055,
            "range": "± 42320520",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 116382757,
            "range": "± 18101542",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 199681999,
            "range": "± 10205450",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 62563477,
            "range": "± 28078820",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 3872842,
            "range": "± 813272",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 6796648,
            "range": "± 1631442",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 2171099,
            "range": "± 1116759",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 14075405,
            "range": "± 1224148",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 10916773,
            "range": "± 1457924",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 11545175,
            "range": "± 1639438",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 11049624,
            "range": "± 1089061",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 10630051,
            "range": "± 6667381",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 6077359,
            "range": "± 302473",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 9444034,
            "range": "± 1119852",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 4729699,
            "range": "± 461942",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 57417773,
            "range": "± 6675554",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1428019,
            "range": "± 100197",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 54031649,
            "range": "± 13158628",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 268962,
            "range": "± 51089",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1791805631531,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 139176613,
            "range": "± 11083760",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 421880439,
            "range": "± 16015212",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 7704465,
            "range": "± 1308695",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 40739632,
            "range": "± 40274131",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 91937671,
            "range": "± 13054193",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 880321897,
            "range": "± 175893946",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 14024789,
            "range": "± 15711512",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 28530461,
            "range": "± 15421572",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3679266,
            "range": "± 66810",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1757255,
            "range": "± 84536",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 316070,
            "range": "± 16100",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 600945,
            "range": "± 28053",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 392735,
            "range": "± 24049",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1469706,
            "range": "± 40570",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 150177,
            "range": "± 5400",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 33442,
            "range": "± 2144",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 473570,
            "range": "± 29163",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1804942,
            "range": "± 41904",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 226098,
            "range": "± 17739",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 169059,
            "range": "± 6701",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 129914972,
            "range": "± 5537570",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1663853,
            "range": "± 279822",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1721500,
            "range": "± 102385",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 151326,
            "range": "± 24918",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 127021478,
            "range": "± 2999030",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2231410,
            "range": "± 135112",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1765780,
            "range": "± 92344",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 48395,
            "range": "± 4474",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 14933734,
            "range": "± 946178",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14636747,
            "range": "± 471314",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5478090,
            "range": "± 197209",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7167139,
            "range": "± 1822429",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 576026,
            "range": "± 56216",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 4826179,
            "range": "± 3279476",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 81628877,
            "range": "± 10859325",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3383862,
            "range": "± 234471",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43676710,
            "range": "± 2319186",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1479183,
            "range": "± 161363",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 89964792,
            "range": "± 12909542",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1065917544,
            "range": "± 124497965",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1337186783,
            "range": "± 34942892",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2878401244,
            "range": "± 17590085",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 200743921,
            "range": "± 7630279",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 326763493,
            "range": "± 8144751",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 139724365,
            "range": "± 58132080",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5604856,
            "range": "± 1260041",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 8314678,
            "range": "± 2060681",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3935482,
            "range": "± 1073059",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 25176912,
            "range": "± 2517970",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 20643184,
            "range": "± 3646773",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 22311520,
            "range": "± 760670",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 20621453,
            "range": "± 3691329",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 17514038,
            "range": "± 9830325",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 9838435,
            "range": "± 458305",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 13224039,
            "range": "± 21136160",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 9244859,
            "range": "± 971246",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 63738700,
            "range": "± 8021432",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2120956,
            "range": "± 216466",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 67689652,
            "range": "± 3842422",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 316296,
            "range": "± 21712",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1791891349812,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 191999487,
            "range": "± 36497870",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 521461683,
            "range": "± 21229967",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10045731,
            "range": "± 1681156",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 52792712,
            "range": "± 6424752",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 96282229,
            "range": "± 1518299",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 930007178,
            "range": "± 29653867",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9043088,
            "range": "± 4061587",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 28563679,
            "range": "± 4041922",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3757735,
            "range": "± 80093",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1928323,
            "range": "± 153945",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 304749,
            "range": "± 9011",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 628206,
            "range": "± 94708",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 390613,
            "range": "± 13592",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1454291,
            "range": "± 25526",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 157777,
            "range": "± 7753",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 33068,
            "range": "± 1645",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 477949,
            "range": "± 19869",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1796393,
            "range": "± 22892",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 230627,
            "range": "± 19255",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 180716,
            "range": "± 5009",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 131260361,
            "range": "± 3194680",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1659727,
            "range": "± 217463",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1732726,
            "range": "± 92219",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 153998,
            "range": "± 17867",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 129375110,
            "range": "± 2886421",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2364650,
            "range": "± 159944",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1738998,
            "range": "± 40057",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 46271,
            "range": "± 12132",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 15013586,
            "range": "± 456328",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14489660,
            "range": "± 385709",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5644528,
            "range": "± 171182",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7331086,
            "range": "± 1990087",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 582297,
            "range": "± 58825",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5893838,
            "range": "± 1912606",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 87879296,
            "range": "± 12014161",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3246927,
            "range": "± 300940",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43414746,
            "range": "± 8490035",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1530989,
            "range": "± 236104",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 90181343,
            "range": "± 10013215",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1028434862,
            "range": "± 106175111",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1225935695,
            "range": "± 24804857",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2900672067,
            "range": "± 35234204",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 185402062,
            "range": "± 2877519",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 315127607,
            "range": "± 12189771",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 71821498,
            "range": "± 88873365",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 6886336,
            "range": "± 2153170",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 8139470,
            "range": "± 21315135",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 4131137,
            "range": "± 659538",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 22364812,
            "range": "± 2262304",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 17451285,
            "range": "± 2251865",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 16756461,
            "range": "± 669414",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 16567214,
            "range": "± 1371276",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 15198089,
            "range": "± 5131749",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 8760331,
            "range": "± 367770",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 12659970,
            "range": "± 1683319",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 7788713,
            "range": "± 291471",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 49722941,
            "range": "± 8694559",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2312194,
            "range": "± 298346",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 50777388,
            "range": "± 7914142",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 375884,
            "range": "± 19183",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1791970014777,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 85818034,
            "range": "± 9897663",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 354255405,
            "range": "± 16815155",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 5997653,
            "range": "± 660609",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 31936650,
            "range": "± 1696511",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 56339486,
            "range": "± 3553361",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 674040875,
            "range": "± 19212362",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 7608775,
            "range": "± 5704378",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 28588914,
            "range": "± 1641322",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2811280,
            "range": "± 30799",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 2161135,
            "range": "± 79946",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 290546,
            "range": "± 24342",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 520587,
            "range": "± 12866",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 546319,
            "range": "± 6946",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1967721,
            "range": "± 133803",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 192202,
            "range": "± 6971",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 43654,
            "range": "± 2846",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 573235,
            "range": "± 14553",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 2433105,
            "range": "± 79366",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 205971,
            "range": "± 27068",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 173050,
            "range": "± 5123",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 128611719,
            "range": "± 2987915",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1734057,
            "range": "± 159457",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1557794,
            "range": "± 29451",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 173631,
            "range": "± 21756",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 128311346,
            "range": "± 2382245",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2425600,
            "range": "± 98754",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1579210,
            "range": "± 105551",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 68431,
            "range": "± 9224",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 11744591,
            "range": "± 335572",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 10712226,
            "range": "± 137577",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 4726755,
            "range": "± 184409",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7578572,
            "range": "± 1863798",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 531580,
            "range": "± 80831",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5759509,
            "range": "± 1795169",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 89722519,
            "range": "± 10747178",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3211968,
            "range": "± 300867",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 44036265,
            "range": "± 1833955",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1204513,
            "range": "± 63164",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 110209463,
            "range": "± 18346440",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1266090188,
            "range": "± 232870842",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1061903887,
            "range": "± 121250690",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 1853167085,
            "range": "± 99530442",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 119667746,
            "range": "± 1816866",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 195917547,
            "range": "± 7009832",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 41702745,
            "range": "± 23947422",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5727178,
            "range": "± 7659723",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 4188976,
            "range": "± 2885753",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3168968,
            "range": "± 127143549",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 14739394,
            "range": "± 1287112",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 11123517,
            "range": "± 1155308",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 12568356,
            "range": "± 1373875",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 11671618,
            "range": "± 1179543",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 11307765,
            "range": "± 12112004",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 5991201,
            "range": "± 219419",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 9669024,
            "range": "± 10482665",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 5106657,
            "range": "± 1064597",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 52189956,
            "range": "± 12938415",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1482827,
            "range": "± 52762",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 58144460,
            "range": "± 12448530",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 258704,
            "range": "± 15970",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1792054784048,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 198843545,
            "range": "± 14751623",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 590180896,
            "range": "± 44920557",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10190310,
            "range": "± 972966",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 61328688,
            "range": "± 9630347",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 110649091,
            "range": "± 1652764",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 954682398,
            "range": "± 37785552",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9684525,
            "range": "± 4055999",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 28562729,
            "range": "± 4109516",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3692290,
            "range": "± 51952",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1840878,
            "range": "± 87072",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 314897,
            "range": "± 11329",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 656607,
            "range": "± 19903",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 418399,
            "range": "± 12634",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1519876,
            "range": "± 34929",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 162428,
            "range": "± 6834",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 35412,
            "range": "± 3491",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 519663,
            "range": "± 24599",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1829682,
            "range": "± 26287",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 230176,
            "range": "± 21004",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 176548,
            "range": "± 6573",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 128620808,
            "range": "± 2966794",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1694908,
            "range": "± 403457",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1689717,
            "range": "± 123274",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 148572,
            "range": "± 17371",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 129567451,
            "range": "± 9326155",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2371888,
            "range": "± 215865",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1801871,
            "range": "± 88068",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 51521,
            "range": "± 8522",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 15016645,
            "range": "± 535873",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14614205,
            "range": "± 420966",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5637953,
            "range": "± 194338",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7373416,
            "range": "± 3053765",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 617911,
            "range": "± 82221",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5805841,
            "range": "± 1882991",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 87552972,
            "range": "± 8205741",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3517015,
            "range": "± 325311",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43451585,
            "range": "± 3329638",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1594959,
            "range": "± 170753",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 90371497,
            "range": "± 17620541",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1131343435,
            "range": "± 140637833",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1070773811,
            "range": "± 166517580",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 1809412240,
            "range": "± 33547376",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 115406022,
            "range": "± 13805550",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 201672782,
            "range": "± 3811569",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 63762029,
            "range": "± 10611688",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 3388230,
            "range": "± 815093",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 7616137,
            "range": "± 20704612",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3414474,
            "range": "± 1112614",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 14618536,
            "range": "± 1690933",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 11061315,
            "range": "± 932741",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 12031391,
            "range": "± 1132059",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 11127984,
            "range": "± 3249067",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 11636392,
            "range": "± 9240706",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 6039106,
            "range": "± 428078",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 10065769,
            "range": "± 2075335",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 5312461,
            "range": "± 321747",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 56648974,
            "range": "± 10514912",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1653388,
            "range": "± 121489",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 59090506,
            "range": "± 6529872",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 307600,
            "range": "± 28891",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1792141538301,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 86574968,
            "range": "± 9924812",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 349695970,
            "range": "± 22896767",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 6108292,
            "range": "± 769259",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 30924928,
            "range": "± 2973047",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 58421362,
            "range": "± 8097999",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 709467835,
            "range": "± 186606559",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 5218049,
            "range": "± 2414773",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 23482587,
            "range": "± 19956287",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2704969,
            "range": "± 46471",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1897609,
            "range": "± 63498",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 264803,
            "range": "± 18235",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 465139,
            "range": "± 20183",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 510184,
            "range": "± 12273",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1901886,
            "range": "± 38623",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 176912,
            "range": "± 12409",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 41533,
            "range": "± 1745",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 570393,
            "range": "± 28938",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 2302671,
            "range": "± 52774",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 198366,
            "range": "± 19138",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 166157,
            "range": "± 3520",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 111240643,
            "range": "± 4047060",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1793275,
            "range": "± 198285",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1551142,
            "range": "± 90479",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 235169,
            "range": "± 24633",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 114201341,
            "range": "± 2395615",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2451672,
            "range": "± 116295",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1557631,
            "range": "± 285310",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 88751,
            "range": "± 11668",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 11490969,
            "range": "± 474371",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 10486102,
            "range": "± 237880",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 4852898,
            "range": "± 212521",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 6079157,
            "range": "± 1881908",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 576929,
            "range": "± 65290",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5216873,
            "range": "± 2297136",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 88518563,
            "range": "± 11763498",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3586618,
            "range": "± 487408",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43781936,
            "range": "± 3288754",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1389572,
            "range": "± 152715",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 111714123,
            "range": "± 64646983",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1125353406,
            "range": "± 132795066",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1308064551,
            "range": "± 36581617",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2837940956,
            "range": "± 27401788",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 195584670,
            "range": "± 8411304",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 315982299,
            "range": "± 9619143",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 65130619,
            "range": "± 58210768",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5800095,
            "range": "± 5978618",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 7303579,
            "range": "± 21671026",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3556182,
            "range": "± 1697102",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 25685028,
            "range": "± 1754033",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 20076711,
            "range": "± 2940467",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 21810020,
            "range": "± 620579",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 19703241,
            "range": "± 2677965",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 17441237,
            "range": "± 3268716",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 9776858,
            "range": "± 994308",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 13471154,
            "range": "± 1574590",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 8798593,
            "range": "± 441835",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 60745493,
            "range": "± 16559080",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2172708,
            "range": "± 126402",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 62772724,
            "range": "± 12841480",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 343344,
            "range": "± 41576",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1792225606254,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 135570541,
            "range": "± 19034507",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 582821049,
            "range": "± 13289862",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 11208029,
            "range": "± 792540",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 55545254,
            "range": "± 4002150",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 85088489,
            "range": "± 1180516",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 961340026,
            "range": "± 8663774",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 8587232,
            "range": "± 3257928",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 36070454,
            "range": "± 5316132",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3653301,
            "range": "± 59952",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1763917,
            "range": "± 59572",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 270576,
            "range": "± 21499",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 598218,
            "range": "± 38119",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 387085,
            "range": "± 10217",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1427267,
            "range": "± 48149",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 147949,
            "range": "± 8951",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 30906,
            "range": "± 2050",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 479086,
            "range": "± 14591",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1792417,
            "range": "± 19545",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 222788,
            "range": "± 10175",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 164098,
            "range": "± 4712",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 127284997,
            "range": "± 5373486",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1678519,
            "range": "± 57785",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1676499,
            "range": "± 93537",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 152321,
            "range": "± 22292",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 128108214,
            "range": "± 4452767",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2223115,
            "range": "± 112761",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1741098,
            "range": "± 85153",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 45520,
            "range": "± 13811",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 14779340,
            "range": "± 607266",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14523558,
            "range": "± 374643",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5667553,
            "range": "± 163145",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 6851062,
            "range": "± 2648176",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 564190,
            "range": "± 53222",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6458508,
            "range": "± 3225050",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 86720518,
            "range": "± 8869356",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3440064,
            "range": "± 197809",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43380989,
            "range": "± 5774076",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1374994,
            "range": "± 181154",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 91150813,
            "range": "± 6130515",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1186978524,
            "range": "± 238876262",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1328651320,
            "range": "± 34735027",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2951854274,
            "range": "± 28297816",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 205787866,
            "range": "± 8628019",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 329273399,
            "range": "± 10206191",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 70870543,
            "range": "± 69937336",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5676756,
            "range": "± 32002257",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 7306855,
            "range": "± 2500370",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3758168,
            "range": "± 1203057",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 26375929,
            "range": "± 1785798",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 20948127,
            "range": "± 4809915",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 23211606,
            "range": "± 1808821",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 21339701,
            "range": "± 1928414",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 17354815,
            "range": "± 3311221",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10022500,
            "range": "± 648059",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 13735464,
            "range": "± 32361609",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 9212184,
            "range": "± 611466",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 58582997,
            "range": "± 14627287",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2188925,
            "range": "± 210690",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 70014457,
            "range": "± 12957942",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 321938,
            "range": "± 25569",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1792312935177,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 199685299,
            "range": "± 30464050",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 570653893,
            "range": "± 41032411",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10347157,
            "range": "± 1079482",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 57810456,
            "range": "± 4461192",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 108714883,
            "range": "± 1258904",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 947718149,
            "range": "± 30104577",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9808590,
            "range": "± 3837785",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 29646241,
            "range": "± 3948269",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3657775,
            "range": "± 43507",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1821235,
            "range": "± 121567",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 267421,
            "range": "± 12574",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 634949,
            "range": "± 19658",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 410272,
            "range": "± 14402",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1508437,
            "range": "± 37216",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 149770,
            "range": "± 4151",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 33742,
            "range": "± 2468",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 498750,
            "range": "± 14666",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1824608,
            "range": "± 17818",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 223282,
            "range": "± 31484",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 170776,
            "range": "± 9074",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 124495991,
            "range": "± 3257833",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1492204,
            "range": "± 182296",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1632224,
            "range": "± 128625",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 112585,
            "range": "± 21632",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 124742391,
            "range": "± 3925337",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2148057,
            "range": "± 87994",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1641981,
            "range": "± 93286",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 34855,
            "range": "± 6645",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 14328916,
            "range": "± 383495",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14064529,
            "range": "± 319004",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5696217,
            "range": "± 167692",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7730162,
            "range": "± 1405308",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 533182,
            "range": "± 96948",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6448195,
            "range": "± 1518820",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 88236409,
            "range": "± 12234069",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3119893,
            "range": "± 212363",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43149388,
            "range": "± 12777117",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1251875,
            "range": "± 111331",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 87153748,
            "range": "± 13690352",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1120913836,
            "range": "± 153679475",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1052985580,
            "range": "± 55434920",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2142292951,
            "range": "± 22925904",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 139905745,
            "range": "± 8472022",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 242813572,
            "range": "± 8100530",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 49893633,
            "range": "± 24972565",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 7594407,
            "range": "± 317157794",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 4176475,
            "range": "± 3041646",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3099608,
            "range": "± 1648223",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 18249246,
            "range": "± 1077553",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 14536301,
            "range": "± 1307104",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 15078185,
            "range": "± 1542311",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 13956994,
            "range": "± 1364074",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 12613800,
            "range": "± 2687780",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 7241133,
            "range": "± 1250405",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 10242004,
            "range": "± 1582679",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 6400034,
            "range": "± 230534",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 62621783,
            "range": "± 4321746",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1759240,
            "range": "± 152762",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 65434438,
            "range": "± 1696007",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 269025,
            "range": "± 45056",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1792403051673,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 208021867,
            "range": "± 44995574",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 577682438,
            "range": "± 35502084",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10892720,
            "range": "± 1241484",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 59767300,
            "range": "± 3994882",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 112686179,
            "range": "± 4242867",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 972754718,
            "range": "± 32668509",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9702409,
            "range": "± 3931022",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 30089889,
            "range": "± 4028183",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2252727,
            "range": "± 96226",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1041625,
            "range": "± 43833",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 158292,
            "range": "± 7570",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 307113,
            "range": "± 16130",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 250766,
            "range": "± 7591",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 818572,
            "range": "± 64572",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 93263,
            "range": "± 41984",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 22581,
            "range": "± 39844",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 281868,
            "range": "± 20602",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1048304,
            "range": "± 46335",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 130115,
            "range": "± 12288",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 103400,
            "range": "± 2207",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 73570495,
            "range": "± 2272754",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1003708,
            "range": "± 77346",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 955164,
            "range": "± 36635",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 129936,
            "range": "± 13473",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 71065730,
            "range": "± 1373286",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1079668,
            "range": "± 35318",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 947115,
            "range": "± 49411",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 45599,
            "range": "± 4496",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 7613254,
            "range": "± 249912",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 7048620,
            "range": "± 255652",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 3300051,
            "range": "± 194144",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 5595730,
            "range": "± 1542406",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 301704,
            "range": "± 173799",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5197362,
            "range": "± 1955519",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 67290316,
            "range": "± 7564486",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 2192395,
            "range": "± 394082",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 42654022,
            "range": "± 6411649",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 924550,
            "range": "± 49683",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 80467285,
            "range": "± 18060487",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 929087804,
            "range": "± 77736436",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1494404654,
            "range": "± 41703441",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 3052702499,
            "range": "± 35389783",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 213355240,
            "range": "± 4789415",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 340652000,
            "range": "± 8360209",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 66739400,
            "range": "± 81941374",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 6745602,
            "range": "± 15287028",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 6994879,
            "range": "± 16598490",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3974702,
            "range": "± 1055255",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 27140627,
            "range": "± 2204839",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 22400806,
            "range": "± 3929257",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 23725712,
            "range": "± 1738556",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 20697762,
            "range": "± 1483659",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 17714030,
            "range": "± 3026149",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10561137,
            "range": "± 434609",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 13909902,
            "range": "± 1438244",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 9723897,
            "range": "± 339470",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 63988907,
            "range": "± 13637812",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2317514,
            "range": "± 155472",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 68499699,
            "range": "± 12536323",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 359938,
            "range": "± 22832",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1792487902501,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 197341941,
            "range": "± 17085906",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 599612954,
            "range": "± 41996276",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10206336,
            "range": "± 2141569",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 61073931,
            "range": "± 3782634",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 108423155,
            "range": "± 2558505",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 956301816,
            "range": "± 40428096",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9427726,
            "range": "± 3604005",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 30005778,
            "range": "± 4172381",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3683341,
            "range": "± 62001",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1849983,
            "range": "± 102177",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 293302,
            "range": "± 8644",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 664021,
            "range": "± 17862",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 398694,
            "range": "± 11341",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1457529,
            "range": "± 14862",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 153392,
            "range": "± 10726",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 41100,
            "range": "± 2452",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 491019,
            "range": "± 23872",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1803477,
            "range": "± 15382",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 231983,
            "range": "± 18432",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 173709,
            "range": "± 9380",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 129016753,
            "range": "± 4256291",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1580481,
            "range": "± 236745",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1743866,
            "range": "± 90977",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 146373,
            "range": "± 21777",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 128511195,
            "range": "± 2749130",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2293100,
            "range": "± 88761",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1734177,
            "range": "± 92231",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 50979,
            "range": "± 5596",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 15372970,
            "range": "± 660898",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14697277,
            "range": "± 485108",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5435780,
            "range": "± 271638",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 6092499,
            "range": "± 1520284",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 580043,
            "range": "± 57520",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6368093,
            "range": "± 2267021",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 89659910,
            "range": "± 9731805",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3608793,
            "range": "± 375869",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43855741,
            "range": "± 547475",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1536364,
            "range": "± 197216",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 94710432,
            "range": "± 25833644",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1142730039,
            "range": "± 174737605",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1406796449,
            "range": "± 46787726",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2985012398,
            "range": "± 35117481",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 206861988,
            "range": "± 10754069",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 334953377,
            "range": "± 4591185",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 64977456,
            "range": "± 32785363",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 6499525,
            "range": "± 26122742",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 7719744,
            "range": "± 2242763",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 5463871,
            "range": "± 1153857",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 27458419,
            "range": "± 1586900",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 21923614,
            "range": "± 5554361",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 22875772,
            "range": "± 2167775",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 20812918,
            "range": "± 2531092",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 19260241,
            "range": "± 13343580",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10246465,
            "range": "± 918969",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 14878531,
            "range": "± 30660180",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 9145654,
            "range": "± 371506",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 59312521,
            "range": "± 15397839",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2536281,
            "range": "± 229285",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 70839249,
            "range": "± 12672295",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 401191,
            "range": "± 48256",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1792574119089,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 126734420,
            "range": "± 18204930",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 567171557,
            "range": "± 7814867",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10390849,
            "range": "± 786231",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 52932152,
            "range": "± 4474054",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 77122326,
            "range": "± 6173178",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 951408630,
            "range": "± 13286382",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 7764746,
            "range": "± 3899299",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 39715677,
            "range": "± 5105488",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 4119720,
            "range": "± 222681",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1765319,
            "range": "± 92578",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 265610,
            "range": "± 17982",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 563811,
            "range": "± 12879",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 356542,
            "range": "± 19584",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1408033,
            "range": "± 65482",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 135772,
            "range": "± 4180",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 30507,
            "range": "± 2336",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 467884,
            "range": "± 36879",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1740946,
            "range": "± 42814",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 208613,
            "range": "± 16089",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 172108,
            "range": "± 7083",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 101819331,
            "range": "± 1415602",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1580342,
            "range": "± 251970",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1417495,
            "range": "± 158646",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 139235,
            "range": "± 28122",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 102010775,
            "range": "± 1256884",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2262132,
            "range": "± 96446",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1446288,
            "range": "± 100264",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 42334,
            "range": "± 6015",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 14758655,
            "range": "± 609636",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14412398,
            "range": "± 349347",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 6000697,
            "range": "± 300262",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7252177,
            "range": "± 1423362",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 556859,
            "range": "± 70709",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6035177,
            "range": "± 3288559",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 88500607,
            "range": "± 8793508",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3379684,
            "range": "± 389298",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43002094,
            "range": "± 5401239",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1351434,
            "range": "± 307040",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 90426763,
            "range": "± 3363693",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1208362760,
            "range": "± 188972109",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1365502729,
            "range": "± 28473942",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2950397838,
            "range": "± 42637888",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 203115591,
            "range": "± 10015526",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 324200288,
            "range": "± 4032980",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 64631261,
            "range": "± 71647042",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5538914,
            "range": "± 3145213",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 8093650,
            "range": "± 15284453",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 4716310,
            "range": "± 1133082",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 25902808,
            "range": "± 1451672",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 20803433,
            "range": "± 2677400",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 22563939,
            "range": "± 1448025",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 20335596,
            "range": "± 2646854",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 18208546,
            "range": "± 13988127",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10285357,
            "range": "± 360241",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 15237474,
            "range": "± 4384384",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 9308299,
            "range": "± 550783",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 66158990,
            "range": "± 8911067",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2389503,
            "range": "± 162378",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 69779831,
            "range": "± 4203084",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 362139,
            "range": "± 27621",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1792660799151,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 131107848,
            "range": "± 22608782",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 417198332,
            "range": "± 19013879",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 9192164,
            "range": "± 2739277",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 43089948,
            "range": "± 9198909",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 245246322,
            "range": "± 106108226",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 1205931474,
            "range": "± 277145902",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 19580917,
            "range": "± 27300981",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 86083309,
            "range": "± 32642198",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3578147,
            "range": "± 68412",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1799005,
            "range": "± 106319",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 284781,
            "range": "± 12916",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 599002,
            "range": "± 32945",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 384582,
            "range": "± 21059",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1462933,
            "range": "± 16157",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 149183,
            "range": "± 5763",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 33206,
            "range": "± 2333",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 481072,
            "range": "± 15636",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1789768,
            "range": "± 45354",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 223766,
            "range": "± 17599",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 168012,
            "range": "± 5273",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 126945178,
            "range": "± 3744923",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1608750,
            "range": "± 200889",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1716994,
            "range": "± 59584",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 152615,
            "range": "± 20332",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 126553321,
            "range": "± 2954974",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2498597,
            "range": "± 247965",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1786498,
            "range": "± 168457",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 53089,
            "range": "± 23867",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 14495051,
            "range": "± 463818",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14080518,
            "range": "± 346714",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5692704,
            "range": "± 251386",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7381419,
            "range": "± 2600876",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 589040,
            "range": "± 121536",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5419573,
            "range": "± 2199705",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 86125827,
            "range": "± 12132632",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3441055,
            "range": "± 520966",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43320105,
            "range": "± 6930586",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1546751,
            "range": "± 146708",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 89365707,
            "range": "± 15980329",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1168287294,
            "range": "± 162186167",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1208818059,
            "range": "± 37786070",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2690748302,
            "range": "± 20166994",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 179522850,
            "range": "± 8172164",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 301026017,
            "range": "± 11855300",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 90610596,
            "range": "± 53558716",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 6007040,
            "range": "± 1310276",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 8771452,
            "range": "± 16073962",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3932619,
            "range": "± 795318",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 23098635,
            "range": "± 884200",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 19011519,
            "range": "± 2201325",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 18064595,
            "range": "± 977181",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 17832756,
            "range": "± 983514",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 14853948,
            "range": "± 2926236",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10196549,
            "range": "± 291152",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 12691827,
            "range": "± 1202877",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 8747105,
            "range": "± 462089",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 51998857,
            "range": "± 6104767",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2717357,
            "range": "± 259744",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 49457195,
            "range": "± 12570949",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 410979,
            "range": "± 78149",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1792746778527,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 219096092,
            "range": "± 25857893",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 564130603,
            "range": "± 22512286",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 9903874,
            "range": "± 4536201",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 57445606,
            "range": "± 3733567",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 107377447,
            "range": "± 2183391",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 923597096,
            "range": "± 19568635",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 8928942,
            "range": "± 3466299",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 27976061,
            "range": "± 4175362",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2948438,
            "range": "± 65313",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1341328,
            "range": "± 27608",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 197756,
            "range": "± 4185",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 417309,
            "range": "± 5727",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 280209,
            "range": "± 4525",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1100603,
            "range": "± 30589",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 115145,
            "range": "± 7317",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 32237,
            "range": "± 2403",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 340862,
            "range": "± 12568",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1354552,
            "range": "± 21360",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 160008,
            "range": "± 26385",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 124393,
            "range": "± 2651",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 85198830,
            "range": "± 9562949",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1102932,
            "range": "± 161615",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1152455,
            "range": "± 32312",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 143747,
            "range": "± 17506",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 84056798,
            "range": "± 5906482",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1551330,
            "range": "± 26177",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1152071,
            "range": "± 54903",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 48428,
            "range": "± 7415",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 10163072,
            "range": "± 260724",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 9819611,
            "range": "± 128280",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 4736338,
            "range": "± 117590",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 5799550,
            "range": "± 1260138",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 398814,
            "range": "± 55630",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6719562,
            "range": "± 2339033",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 76955790,
            "range": "± 8069329",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 2506366,
            "range": "± 391832",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43056181,
            "range": "± 616386",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 956100,
            "range": "± 88525",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 79019124,
            "range": "± 302713",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1062496723,
            "range": "± 174010716",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1054872776,
            "range": "± 24181356",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2150665123,
            "range": "± 228723181",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 127573617,
            "range": "± 17226966",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 225347695,
            "range": "± 13007959",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 68017953,
            "range": "± 25723827",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 4497084,
            "range": "± 1056840",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 7212027,
            "range": "± 1903326",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3124405,
            "range": "± 658674",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 14928031,
            "range": "± 2374932",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 11425779,
            "range": "± 615009",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 11736388,
            "range": "± 1943914",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 10806882,
            "range": "± 1251016",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 11448970,
            "range": "± 7190084",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 5955299,
            "range": "± 393038",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 8972304,
            "range": "± 626619",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 4817190,
            "range": "± 420808",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 56526179,
            "range": "± 7613352",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1528308,
            "range": "± 175205",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 53958515,
            "range": "± 12430185",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 256837,
            "range": "± 27350",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1792831723628,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 206799712,
            "range": "± 22924079",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 595594663,
            "range": "± 44388671",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10396884,
            "range": "± 1158557",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 69064667,
            "range": "± 3690412",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 113021038,
            "range": "± 2067860",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 976577980,
            "range": "± 23296622",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 10334539,
            "range": "± 3763072",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 47980502,
            "range": "± 4613894",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2997029,
            "range": "± 72079",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1345103,
            "range": "± 53900",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 203711,
            "range": "± 10737",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 416749,
            "range": "± 26180",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 287076,
            "range": "± 4276",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1100004,
            "range": "± 14120",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 116664,
            "range": "± 6881",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 31705,
            "range": "± 1998",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 347071,
            "range": "± 22303",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1342324,
            "range": "± 13917",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 155339,
            "range": "± 17392",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 123078,
            "range": "± 4808",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 83720606,
            "range": "± 1556765",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1177842,
            "range": "± 300858",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1153257,
            "range": "± 60396",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 150533,
            "range": "± 12201",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 83519417,
            "range": "± 1049590",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1467011,
            "range": "± 20041",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1171003,
            "range": "± 22540",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 58949,
            "range": "± 5623",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 10346739,
            "range": "± 199481",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 9868729,
            "range": "± 159666",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 4574818,
            "range": "± 124881",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7554412,
            "range": "± 2186148",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 398040,
            "range": "± 53125",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5877256,
            "range": "± 1759804",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 78402225,
            "range": "± 10226051",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 2531696,
            "range": "± 335862",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 42687708,
            "range": "± 3055386",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1051357,
            "range": "± 111594",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 79382053,
            "range": "± 1722854",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1023375106,
            "range": "± 234630970",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1420662768,
            "range": "± 45878466",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 3030451902,
            "range": "± 28532620",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 212515937,
            "range": "± 8960789",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 339724977,
            "range": "± 1974147",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 67935408,
            "range": "± 48646460",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5271158,
            "range": "± 19581963",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 7788536,
            "range": "± 2593378",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 4324272,
            "range": "± 2018912",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 26843452,
            "range": "± 2100438",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 21162227,
            "range": "± 5252104",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 22949755,
            "range": "± 1345579",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 20796756,
            "range": "± 1478161",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 17419759,
            "range": "± 3265960",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10138921,
            "range": "± 852667",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 14210697,
            "range": "± 1475762",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 9460193,
            "range": "± 666545",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 60648993,
            "range": "± 13429686",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2286703,
            "range": "± 189391",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 70607825,
            "range": "± 5400652",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 327816,
            "range": "± 22658",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1792919161515,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 138146191,
            "range": "± 23786177",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 408261217,
            "range": "± 11158443",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 7521899,
            "range": "± 1465201",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 41785186,
            "range": "± 10866651",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 91895866,
            "range": "± 105900934",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 1122466640,
            "range": "± 264164271",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 14938065,
            "range": "± 22097724",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 28034653,
            "range": "± 10269213",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2965692,
            "range": "± 101281",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1373910,
            "range": "± 250412",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 240248,
            "range": "± 50726",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 436484,
            "range": "± 7709",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 282478,
            "range": "± 5842",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1082672,
            "range": "± 14174",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 108223,
            "range": "± 6083",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 35036,
            "range": "± 2749",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 339408,
            "range": "± 12861",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1340932,
            "range": "± 17017",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 162755,
            "range": "± 9583",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 125587,
            "range": "± 23432",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 84886274,
            "range": "± 2075126",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1126601,
            "range": "± 165731",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1178334,
            "range": "± 71995",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 146476,
            "range": "± 8786",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 83838610,
            "range": "± 2426539",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1492243,
            "range": "± 28920",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1141529,
            "range": "± 38867",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 50706,
            "range": "± 4521",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 10145054,
            "range": "± 266729",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 9775940,
            "range": "± 155402",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 4480717,
            "range": "± 152090",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 6095067,
            "range": "± 1715716",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 406637,
            "range": "± 51102",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 4491625,
            "range": "± 1619610",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 77783091,
            "range": "± 13575076",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 2840127,
            "range": "± 502553",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43091124,
            "range": "± 7171855",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1048792,
            "range": "± 150074",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 82709766,
            "range": "± 1869910",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 953660914,
            "range": "± 140236520",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1092684522,
            "range": "± 35403672",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2311504069,
            "range": "± 54718346",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 150086643,
            "range": "± 13216772",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 256571891,
            "range": "± 11798601",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 63441886,
            "range": "± 101667834",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 7338502,
            "range": "± 320642406",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 4395058,
            "range": "± 69763788",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 2410927,
            "range": "± 21844254",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 18383912,
            "range": "± 1725841",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 14728926,
            "range": "± 1946387",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 16415628,
            "range": "± 1828115",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 14027850,
            "range": "± 1249701",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 13134682,
            "range": "± 14483486",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 7172234,
            "range": "± 421715",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 12025356,
            "range": "± 1437283",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 6554973,
            "range": "± 759917",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 62871526,
            "range": "± 5244418",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1805811,
            "range": "± 80459",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 65364797,
            "range": "± 2610271",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 304751,
            "range": "± 28057",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1793008153124,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 148734025,
            "range": "± 7066142",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 462439440,
            "range": "± 34973595",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 7929077,
            "range": "± 815032",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 40748021,
            "range": "± 2046741",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 93220316,
            "range": "± 27299470",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 892053289,
            "range": "± 60951850",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 7850416,
            "range": "± 3399811",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 44452345,
            "range": "± 21190705",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3662602,
            "range": "± 78722",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1749864,
            "range": "± 104360",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 300125,
            "range": "± 12827",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 573533,
            "range": "± 19194",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 379851,
            "range": "± 15950",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1422670,
            "range": "± 39933",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 151487,
            "range": "± 7330",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 39270,
            "range": "± 3704",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 481387,
            "range": "± 16633",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1769032,
            "range": "± 21954",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 222065,
            "range": "± 14635",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 166349,
            "range": "± 5183",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 133550691,
            "range": "± 3980141",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1612987,
            "range": "± 203253",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1742284,
            "range": "± 100804",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 146574,
            "range": "± 20176",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 131107584,
            "range": "± 4419780",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2279874,
            "range": "± 95186",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1746101,
            "range": "± 37135",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 45555,
            "range": "± 9682",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 15071584,
            "range": "± 608365",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14541315,
            "range": "± 484751",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5580119,
            "range": "± 282003",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7712763,
            "range": "± 1923971",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 571239,
            "range": "± 56360",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6472342,
            "range": "± 2069537",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 88956529,
            "range": "± 10886615",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3615826,
            "range": "± 402916",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 42785773,
            "range": "± 2495286",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1575207,
            "range": "± 78106",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 94597897,
            "range": "± 15794806",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1093818472,
            "range": "± 83797606",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1383607328,
            "range": "± 39965553",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2983386164,
            "range": "± 26395528",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 208846760,
            "range": "± 11188106",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 333373616,
            "range": "± 5635526",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 68643684,
            "range": "± 47864393",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5663800,
            "range": "± 24998813",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 6308789,
            "range": "± 15555779",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 4493261,
            "range": "± 1066142",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 26692639,
            "range": "± 1640190",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 20912106,
            "range": "± 3870682",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 22885388,
            "range": "± 1471052",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 21254202,
            "range": "± 3105788",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 19794501,
            "range": "± 10385587",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10221186,
            "range": "± 413374",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 13764957,
            "range": "± 1421211",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 9118470,
            "range": "± 521569",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 66829297,
            "range": "± 12338073",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2217948,
            "range": "± 123894",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 65595465,
            "range": "± 5169176",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 358276,
            "range": "± 29953",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1793094350749,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 198814964,
            "range": "± 36515742",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 590274489,
            "range": "± 43067100",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10564962,
            "range": "± 949396",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 64257950,
            "range": "± 7636848",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 112122049,
            "range": "± 2736994",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 949443211,
            "range": "± 36402499",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9434082,
            "range": "± 3485549",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 29998584,
            "range": "± 4371957",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2751062,
            "range": "± 80304",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 2000584,
            "range": "± 53914",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 350840,
            "range": "± 20791",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 607147,
            "range": "± 10990",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 537569,
            "range": "± 28017",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1850441,
            "range": "± 52183",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 199847,
            "range": "± 22109",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 53348,
            "range": "± 3253",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 582150,
            "range": "± 34631",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 2195666,
            "range": "± 67182",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 218800,
            "range": "± 24038",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 171161,
            "range": "± 10243",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 103800360,
            "range": "± 1472005",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 2003409,
            "range": "± 139161",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1579190,
            "range": "± 34643",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 185407,
            "range": "± 28639",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 104457041,
            "range": "± 1648292",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2383790,
            "range": "± 73577",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1505439,
            "range": "± 55556",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 73863,
            "range": "± 11019",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 12250910,
            "range": "± 436506",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 11492548,
            "range": "± 239611",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 4934247,
            "range": "± 328443",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 6311981,
            "range": "± 1419660",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 555652,
            "range": "± 56824",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6176517,
            "range": "± 2497583",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 89656734,
            "range": "± 14234048",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3696039,
            "range": "± 311986",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 41746829,
            "range": "± 12333327",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1502702,
            "range": "± 157274",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 106566263,
            "range": "± 65304173",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1082788392,
            "range": "± 182700603",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1071441285,
            "range": "± 123723491",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 1848810377,
            "range": "± 51973819",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 116980844,
            "range": "± 13276126",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 214816238,
            "range": "± 14548768",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 53652804,
            "range": "± 26884369",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 6592785,
            "range": "± 317082159",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 6467074,
            "range": "± 2047017",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 2316297,
            "range": "± 280577",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 15002901,
            "range": "± 1237158",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 11860660,
            "range": "± 2425879",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 12073154,
            "range": "± 1336758",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 12050705,
            "range": "± 1165711",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 11507457,
            "range": "± 11865742",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 6532730,
            "range": "± 453958",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 10617725,
            "range": "± 1291271",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 5288208,
            "range": "± 328665",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 58656872,
            "range": "± 6524621",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1637308,
            "range": "± 145595",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 54590018,
            "range": "± 13040580",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 283218,
            "range": "± 26253",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1793183419517,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 197207658,
            "range": "± 8544986",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 582725961,
            "range": "± 48177602",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10040644,
            "range": "± 852698",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 57588415,
            "range": "± 5961907",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 108068824,
            "range": "± 3507159",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 932037355,
            "range": "± 34557629",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9182456,
            "range": "± 5926753",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 30618566,
            "range": "± 3981907",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3680360,
            "range": "± 43325",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1951635,
            "range": "± 72555",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 305244,
            "range": "± 18487",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 639164,
            "range": "± 39775",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 401770,
            "range": "± 15080",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1527588,
            "range": "± 25136",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 157842,
            "range": "± 5055",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 31679,
            "range": "± 1496",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 480150,
            "range": "± 13583",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1772016,
            "range": "± 33745",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 226668,
            "range": "± 14106",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 180523,
            "range": "± 4591",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 131304209,
            "range": "± 2275672",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1663336,
            "range": "± 320079",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1757365,
            "range": "± 64756",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 150360,
            "range": "± 12770",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 130021623,
            "range": "± 3387241",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2376635,
            "range": "± 148255",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1699929,
            "range": "± 116638",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 61129,
            "range": "± 9068",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 15413266,
            "range": "± 598105",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14505069,
            "range": "± 358510",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5915534,
            "range": "± 82970",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 8367437,
            "range": "± 1336162",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 595446,
            "range": "± 39857",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6274380,
            "range": "± 1695538",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 87885988,
            "range": "± 12498182",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3396221,
            "range": "± 300786",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43746196,
            "range": "± 2301526",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1533159,
            "range": "± 113539",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 91285718,
            "range": "± 31312014",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1254842969,
            "range": "± 185828801",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1064699777,
            "range": "± 148241748",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 1661297377,
            "range": "± 34118363",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 107604135,
            "range": "± 19382904",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 192518401,
            "range": "± 17787515",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 62159508,
            "range": "± 14965602",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 2942978,
            "range": "± 1223090",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 7174178,
            "range": "± 16260512",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3534911,
            "range": "± 941382",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 14241982,
            "range": "± 737539",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 10938981,
            "range": "± 1797041",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 11366391,
            "range": "± 1064846",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 10507742,
            "range": "± 1371735",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 10724296,
            "range": "± 1957662",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 5723120,
            "range": "± 676130",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 9125281,
            "range": "± 1266426",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 4923319,
            "range": "± 1947181",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 55030917,
            "range": "± 4323328",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1433003,
            "range": "± 53280",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 55202610,
            "range": "± 12348216",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 272560,
            "range": "± 48222",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1793271239851,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 185406965,
            "range": "± 15262386",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 585010539,
            "range": "± 66973165",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 9940969,
            "range": "± 1289728",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 60614654,
            "range": "± 8400530",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 102353700,
            "range": "± 2179779",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 943333168,
            "range": "± 25170571",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9553364,
            "range": "± 3683134",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 30207025,
            "range": "± 4069762",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3157698,
            "range": "± 96917",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1336622,
            "range": "± 31737",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 199889,
            "range": "± 15655",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 405060,
            "range": "± 5841",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 289385,
            "range": "± 4872",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1060016,
            "range": "± 20677",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 96295,
            "range": "± 5616",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 31850,
            "range": "± 2459",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 350834,
            "range": "± 14613",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1337015,
            "range": "± 31869",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 158826,
            "range": "± 25001",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 134936,
            "range": "± 4535",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 77679285,
            "range": "± 2163837",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1130630,
            "range": "± 159603",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1083095,
            "range": "± 20388",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 127142,
            "range": "± 15258",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 77806537,
            "range": "± 1399810",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1581629,
            "range": "± 32725",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1131716,
            "range": "± 38222",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 53553,
            "range": "± 4719",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 10532083,
            "range": "± 359513",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 9906407,
            "range": "± 166849",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 4465152,
            "range": "± 259164",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 5249335,
            "range": "± 2760074",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 376005,
            "range": "± 78569",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 4718637,
            "range": "± 2740372",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 71112177,
            "range": "± 13600870",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 2616096,
            "range": "± 366588",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 42742587,
            "range": "± 3302463",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 980022,
            "range": "± 87551",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 81602923,
            "range": "± 1144046",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 994901392,
            "range": "± 93263470",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1055704024,
            "range": "± 152972919",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 1664222158,
            "range": "± 28452780",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 106642576,
            "range": "± 3810887",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 186856128,
            "range": "± 2358185",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 57056755,
            "range": "± 44294050",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 3479298,
            "range": "± 859855",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 5749261,
            "range": "± 16520611",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3167465,
            "range": "± 575138",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 13723960,
            "range": "± 1019328",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 10414635,
            "range": "± 986938",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 11433745,
            "range": "± 1434196",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 10441191,
            "range": "± 1008883",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 10659683,
            "range": "± 1629732",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 5472119,
            "range": "± 225830",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 8930301,
            "range": "± 1372342",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 4345685,
            "range": "± 426148",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 54428428,
            "range": "± 8263937",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1506731,
            "range": "± 104437",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 57408913,
            "range": "± 2891248",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 279269,
            "range": "± 25056",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1793357568836,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 147974502,
            "range": "± 26313328",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 507859949,
            "range": "± 18218591",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 11046669,
            "range": "± 764107",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 59977421,
            "range": "± 2878156",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 72607933,
            "range": "± 926726",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 794219672,
            "range": "± 16329454",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 8029391,
            "range": "± 3735322",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 30401017,
            "range": "± 3114505",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2981955,
            "range": "± 46144",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 2177455,
            "range": "± 129043",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 282271,
            "range": "± 14365",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 495485,
            "range": "± 18063",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 544349,
            "range": "± 16660",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 2062349,
            "range": "± 99991",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 181882,
            "range": "± 3825",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 42562,
            "range": "± 4184",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 583487,
            "range": "± 20343",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 2389709,
            "range": "± 66507",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 201586,
            "range": "± 23506",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 178163,
            "range": "± 3643",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 110796929,
            "range": "± 3844498",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1643541,
            "range": "± 113676",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1373729,
            "range": "± 42538",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 170229,
            "range": "± 11235",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 114445376,
            "range": "± 3369712",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2529711,
            "range": "± 71448",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1440872,
            "range": "± 99022",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 70044,
            "range": "± 7162",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 11777757,
            "range": "± 547548",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 10750224,
            "range": "± 99244",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5419068,
            "range": "± 350775",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7735175,
            "range": "± 2680366",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 613336,
            "range": "± 147877",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 4784475,
            "range": "± 1888431",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 89876559,
            "range": "± 8295585",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3577833,
            "range": "± 393088",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43907876,
            "range": "± 4689678",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1345341,
            "range": "± 150691",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 113118027,
            "range": "± 2069233",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1143180884,
            "range": "± 160973881",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1266568453,
            "range": "± 31957065",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2779919810,
            "range": "± 34541034",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 185814654,
            "range": "± 12408051",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 313819830,
            "range": "± 4850372",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 64223559,
            "range": "± 25331924",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 6061234,
            "range": "± 1377127",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 6962487,
            "range": "± 15279743",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 4894161,
            "range": "± 1684453",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 23610254,
            "range": "± 1449835",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 18715075,
            "range": "± 2038744",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 18448172,
            "range": "± 704406",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 18532406,
            "range": "± 1274978",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 15442314,
            "range": "± 18560390",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 9748243,
            "range": "± 296951",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 13553052,
            "range": "± 1916744",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 8716557,
            "range": "± 233792",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 52468580,
            "range": "± 11982779",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2683170,
            "range": "± 324227",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 59939553,
            "range": "± 741829",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 404893,
            "range": "± 26365",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1793442101902,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 81011290,
            "range": "± 7612688",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 343692875,
            "range": "± 16626165",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 6916361,
            "range": "± 2648691",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 31515962,
            "range": "± 1581324",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 58551537,
            "range": "± 8777941",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 943728404,
            "range": "± 339420577",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 11547225,
            "range": "± 11288908",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 39074525,
            "range": "± 16785098",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3088632,
            "range": "± 123846",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1543824,
            "range": "± 94609",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 210181,
            "range": "± 130311",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 453954,
            "range": "± 17286",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 277276,
            "range": "± 10789",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1420950,
            "range": "± 96400",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 94173,
            "range": "± 5896",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 27387,
            "range": "± 1800",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 339758,
            "range": "± 32345",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1633745,
            "range": "± 54656",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 147173,
            "range": "± 26699",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 102633,
            "range": "± 2080",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 71502702,
            "range": "± 1103041",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1723122,
            "range": "± 805430",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1055082,
            "range": "± 61046",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 131303,
            "range": "± 11138",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 72702622,
            "range": "± 1509245",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1699281,
            "range": "± 34375",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1037308,
            "range": "± 25981",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 54346,
            "range": "± 8922",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 10062725,
            "range": "± 189343",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 9343893,
            "range": "± 141971",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 4432530,
            "range": "± 266797",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7588673,
            "range": "± 1632852",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 534582,
            "range": "± 113381",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5290583,
            "range": "± 1952001",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 73378467,
            "range": "± 7671106",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 2874490,
            "range": "± 345284",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43081236,
            "range": "± 1318823",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1034205,
            "range": "± 73442",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 90702161,
            "range": "± 3656776",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 949212725,
            "range": "± 160085337",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1338347395,
            "range": "± 35929365",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2907969130,
            "range": "± 47587830",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 203249105,
            "range": "± 11231943",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 329051875,
            "range": "± 5163462",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 67311216,
            "range": "± 88796328",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5755066,
            "range": "± 7349948",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 8982580,
            "range": "± 21517086",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3359079,
            "range": "± 1057440",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 25612720,
            "range": "± 1437219",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 20390429,
            "range": "± 3540698",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 22419406,
            "range": "± 868835",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 20159280,
            "range": "± 1886270",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 18329881,
            "range": "± 3072918",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10316988,
            "range": "± 617916",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 15225996,
            "range": "± 25628405",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 9271639,
            "range": "± 1132665",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 65118886,
            "range": "± 13098940",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2221170,
            "range": "± 115517",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 68685770,
            "range": "± 2514447",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 383997,
            "range": "± 16347",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1793531465532,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 79323980,
            "range": "± 5158113",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 350363403,
            "range": "± 20268884",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 5446192,
            "range": "± 963370",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 28474305,
            "range": "± 1537559",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 54839915,
            "range": "± 2903314",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 654188625,
            "range": "± 59038446",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 5335347,
            "range": "± 2496339",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 18933469,
            "range": "± 4067809",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2930875,
            "range": "± 106934",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 2510625,
            "range": "± 154495",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 348298,
            "range": "± 12933",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 690362,
            "range": "± 36857",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 500071,
            "range": "± 25072",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 2298567,
            "range": "± 77823",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 197690,
            "range": "± 8295",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 41798,
            "range": "± 3271",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 563915,
            "range": "± 27476",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 2548024,
            "range": "± 141590",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 213590,
            "range": "± 25358",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 139331,
            "range": "± 10617",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 99280071,
            "range": "± 1445612",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 2673928,
            "range": "± 188404",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1477592,
            "range": "± 36222",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 196741,
            "range": "± 28027",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 99042661,
            "range": "± 1083275",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2710005,
            "range": "± 149031",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1539791,
            "range": "± 73014",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 66050,
            "range": "± 18777",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 12000513,
            "range": "± 491817",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 10864785,
            "range": "± 137400",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5222707,
            "range": "± 427767",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 9742399,
            "range": "± 1919791",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 676212,
            "range": "± 83350",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 7074726,
            "range": "± 1856480",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 87105800,
            "range": "± 9861400",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3494140,
            "range": "± 479428",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 44187313,
            "range": "± 5172821",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1665290,
            "range": "± 198248",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 121971561,
            "range": "± 2216022",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1074951868,
            "range": "± 150072515",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1040279010,
            "range": "± 68779740",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2141628301,
            "range": "± 23364035",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 138542739,
            "range": "± 1842542",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 240839346,
            "range": "± 10184220",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 45867860,
            "range": "± 28358625",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 3980030,
            "range": "± 774856",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 4615882,
            "range": "± 1708918",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 2572197,
            "range": "± 779505",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 18238679,
            "range": "± 1247443",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 14564806,
            "range": "± 936237",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 15132539,
            "range": "± 1879496",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 13856430,
            "range": "± 736976",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 13535581,
            "range": "± 9567670",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 7384250,
            "range": "± 509243",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 11997157,
            "range": "± 22724945",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 6325567,
            "range": "± 202653",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 61552735,
            "range": "± 2984975",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1892871,
            "range": "± 157365",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 64050877,
            "range": "± 12810177",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 311917,
            "range": "± 9861",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1793621329880,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 189824167,
            "range": "± 46394663",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 563571383,
            "range": "± 49128813",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10570698,
            "range": "± 880898",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 62763834,
            "range": "± 5892707",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 103794504,
            "range": "± 2589094",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 958556017,
            "range": "± 38725975",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9925189,
            "range": "± 3863343",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 33007978,
            "range": "± 4193656",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3895581,
            "range": "± 198042",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 2204512,
            "range": "± 88647",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 299544,
            "range": "± 23321",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 706023,
            "range": "± 29806",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 391730,
            "range": "± 18092",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1991936,
            "range": "± 107726",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 146265,
            "range": "± 10192",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 31030,
            "range": "± 2309",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 457908,
            "range": "± 27877",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 2115904,
            "range": "± 89154",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 208839,
            "range": "± 26511",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 122306,
            "range": "± 9179",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 89076627,
            "range": "± 1547768",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 2194278,
            "range": "± 102878",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1468154,
            "range": "± 59113",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 159286,
            "range": "± 29126",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 91698786,
            "range": "± 1703300",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2460764,
            "range": "± 250007",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1407717,
            "range": "± 77364",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 49683,
            "range": "± 8072",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 14564812,
            "range": "± 504521",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 13797728,
            "range": "± 232377",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5954513,
            "range": "± 255194",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 9514149,
            "range": "± 1381408",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 597678,
            "range": "± 202294",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 7513399,
            "range": "± 2278180",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 82429362,
            "range": "± 10399327",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3116753,
            "range": "± 156079",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43295477,
            "range": "± 1867787",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1483701,
            "range": "± 163028",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 98531688,
            "range": "± 2158662",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 995715806,
            "range": "± 262763289",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1456109487,
            "range": "± 45765518",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 3027239293,
            "range": "± 23016723",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 214431714,
            "range": "± 14678524",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 342749781,
            "range": "± 16267134",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 67023247,
            "range": "± 35398298",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 6006184,
            "range": "± 42361953",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 8985638,
            "range": "± 31867689",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3346518,
            "range": "± 2369001",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 26714929,
            "range": "± 2054993",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 22995552,
            "range": "± 2710312",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 23637792,
            "range": "± 701861",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 21452575,
            "range": "± 1564345",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 18473173,
            "range": "± 16086498",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10862038,
            "range": "± 629151",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 15579504,
            "range": "± 9205615",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 9851704,
            "range": "± 1091775",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 63765726,
            "range": "± 12573595",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2258380,
            "range": "± 145393",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 69642229,
            "range": "± 7323177",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 363170,
            "range": "± 19370",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1793706402706,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 189569349,
            "range": "± 18147374",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 592450626,
            "range": "± 43301903",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10620308,
            "range": "± 915073",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 61605128,
            "range": "± 5405657",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 105351750,
            "range": "± 9669893",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 956077121,
            "range": "± 26968554",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 10006155,
            "range": "± 3892513",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 33272129,
            "range": "± 4308977",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3986771,
            "range": "± 157727",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1991006,
            "range": "± 98651",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 280582,
            "range": "± 18160",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 626201,
            "range": "± 22407",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 347516,
            "range": "± 20069",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1825157,
            "range": "± 79808",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 135184,
            "range": "± 9105",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 28683,
            "range": "± 2842",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 441440,
            "range": "± 18021",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 2057473,
            "range": "± 93583",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 213788,
            "range": "± 25886",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 115920,
            "range": "± 4035",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 101631027,
            "range": "± 1569571",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 2143453,
            "range": "± 94953",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1420698,
            "range": "± 85858",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 141004,
            "range": "± 18333",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 104127336,
            "range": "± 6197462",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2224961,
            "range": "± 288310",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1444127,
            "range": "± 102666",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 50374,
            "range": "± 3940",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 15038641,
            "range": "± 509329",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14137100,
            "range": "± 424949",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5899148,
            "range": "± 602942",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 8052051,
            "range": "± 1706595",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 663832,
            "range": "± 64644",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6716145,
            "range": "± 2384533",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 87830600,
            "range": "± 11148557",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3559751,
            "range": "± 625533",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43647389,
            "range": "± 9230356",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1510907,
            "range": "± 114476",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 102315383,
            "range": "± 2124154",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1017424008,
            "range": "± 125106370",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1072561133,
            "range": "± 106786902",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 1735880180,
            "range": "± 31585503",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 111966470,
            "range": "± 18743738",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 196442213,
            "range": "± 15718998",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 62068859,
            "range": "± 16878326",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 3770215,
            "range": "± 1753282",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 7476550,
            "range": "± 21177683",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 2860366,
            "range": "± 670238",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 14090306,
            "range": "± 833336",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 10483437,
            "range": "± 1415831",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 11649263,
            "range": "± 1573480",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 10485082,
            "range": "± 1997526",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 11839681,
            "range": "± 5439116",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 5698658,
            "range": "± 495130",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 9411626,
            "range": "± 1343905",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 5085847,
            "range": "± 1404988",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 54831517,
            "range": "± 13259299",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1642153,
            "range": "± 190259",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 57887837,
            "range": "± 6805901",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 273434,
            "range": "± 24215",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1793793604383,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 114075298,
            "range": "± 10762169",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 529756903,
            "range": "± 19476195",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 9744010,
            "range": "± 676672",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 48473306,
            "range": "± 3035941",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 61854963,
            "range": "± 3930971",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 877321336,
            "range": "± 67335626",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 8610091,
            "range": "± 5491018",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 23788536,
            "range": "± 5973341",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3987260,
            "range": "± 168057",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 2070514,
            "range": "± 133775",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 269523,
            "range": "± 17411",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 627448,
            "range": "± 24220",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 361123,
            "range": "± 21236",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1742435,
            "range": "± 123101",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 134152,
            "range": "± 10506",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 29184,
            "range": "± 1144",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 449299,
            "range": "± 22316",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 2044027,
            "range": "± 105447",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 207270,
            "range": "± 36327",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 121483,
            "range": "± 4366",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 102947544,
            "range": "± 2314485",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 2162888,
            "range": "± 256720",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1402124,
            "range": "± 81093",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 144499,
            "range": "± 12108",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 102530397,
            "range": "± 2052502",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2425374,
            "range": "± 171533",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1474338,
            "range": "± 47738",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 54196,
            "range": "± 8007",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 14699684,
            "range": "± 764334",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14070651,
            "range": "± 319208",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 6303981,
            "range": "± 452138",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 9542495,
            "range": "± 2810045",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 592208,
            "range": "± 60706",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6849446,
            "range": "± 1623733",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 87848852,
            "range": "± 12335743",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3642530,
            "range": "± 292170",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43550593,
            "range": "± 3580167",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1452536,
            "range": "± 139067",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 103173469,
            "range": "± 5989461",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1114517462,
            "range": "± 110641329",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1054642377,
            "range": "± 55589673",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2128602499,
            "range": "± 20227388",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 137700249,
            "range": "± 9463994",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 238461106,
            "range": "± 7700350",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 62260273,
            "range": "± 37573729",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 3807393,
            "range": "± 6143166",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 4671414,
            "range": "± 1946031",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3852299,
            "range": "± 1278162",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 18223968,
            "range": "± 1538676",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 14266503,
            "range": "± 1489593",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 15895678,
            "range": "± 1642304",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 14109979,
            "range": "± 1153497",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 13905994,
            "range": "± 2209420",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 7342233,
            "range": "± 383855",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 11895943,
            "range": "± 5078311",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 6475440,
            "range": "± 708963",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 62351583,
            "range": "± 7321816",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1884309,
            "range": "± 127289",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 64047989,
            "range": "± 2932910",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 297066,
            "range": "± 8891",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1793879986938,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 151153509,
            "range": "± 14333963",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 532207600,
            "range": "± 27895281",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 11205257,
            "range": "± 1843909",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 66381580,
            "range": "± 4204672",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 74599725,
            "range": "± 1291350",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 834220905,
            "range": "± 25467717",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9383023,
            "range": "± 3584321",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 34768479,
            "range": "± 3094312",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3966578,
            "range": "± 288396",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 2088305,
            "range": "± 172308",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 279685,
            "range": "± 4487",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 609569,
            "range": "± 13808",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 353551,
            "range": "± 17230",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1857045,
            "range": "± 212827",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 129191,
            "range": "± 4292",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 27189,
            "range": "± 1436",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 454679,
            "range": "± 27201",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 2052848,
            "range": "± 81316",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 205626,
            "range": "± 12886",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 120055,
            "range": "± 5439",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 106801619,
            "range": "± 1415217",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 2145046,
            "range": "± 436201",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1482078,
            "range": "± 122026",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 145020,
            "range": "± 26260",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 107842587,
            "range": "± 1362970",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2492786,
            "range": "± 152592",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1458087,
            "range": "± 54421",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 62366,
            "range": "± 16863",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 14804002,
            "range": "± 595684",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14115658,
            "range": "± 414664",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 6172611,
            "range": "± 265096",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 8859757,
            "range": "± 3165541",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 603006,
            "range": "± 35545",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6334187,
            "range": "± 2201289",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 86163219,
            "range": "± 8664226",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3279098,
            "range": "± 275806",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43230358,
            "range": "± 4458331",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1377143,
            "range": "± 88154",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 100304911,
            "range": "± 1929028",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1099920534,
            "range": "± 176136886",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1036507094,
            "range": "± 195044680",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 1604747718,
            "range": "± 36183167",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 99905986,
            "range": "± 4256761",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 177247992,
            "range": "± 8680157",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 61812290,
            "range": "± 23579638",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 3090133,
            "range": "± 514815",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 5179592,
            "range": "± 21775406",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 1919440,
            "range": "± 1367703",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 13038634,
            "range": "± 1000086",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 9430016,
            "range": "± 1135159",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 11025876,
            "range": "± 764233",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 9306644,
            "range": "± 846080",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 10727071,
            "range": "± 3709404",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 5034097,
            "range": "± 421981",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 8468180,
            "range": "± 11519677",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 3853254,
            "range": "± 227036",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 53714254,
            "range": "± 6690721",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1057512,
            "range": "± 70004",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 56372478,
            "range": "± 4054257",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 99790,
            "range": "± 8615",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1793966311693,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 131806986,
            "range": "± 12623830",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 439353958,
            "range": "± 38507389",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 9539831,
            "range": "± 657864",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 39949563,
            "range": "± 43005038",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 108114209,
            "range": "± 70112915",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 1615699491,
            "range": "± 516112801",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 12169960,
            "range": "± 11043397",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 36967995,
            "range": "± 33952989",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2430295,
            "range": "± 84133",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1314797,
            "range": "± 61826",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 172454,
            "range": "± 18257",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 369118,
            "range": "± 10574",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 256236,
            "range": "± 7293",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1213501,
            "range": "± 65147",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 86199,
            "range": "± 40039",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 18274,
            "range": "± 1321",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 297397,
            "range": "± 10818",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1238608,
            "range": "± 55566",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 119722,
            "range": "± 21015",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 73833,
            "range": "± 3804",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 62861120,
            "range": "± 2688777",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1210345,
            "range": "± 271406",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 883189,
            "range": "± 31487",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 131344,
            "range": "± 9372",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 62442819,
            "range": "± 10427542",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1135587,
            "range": "± 81526",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 929483,
            "range": "± 61760",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 44702,
            "range": "± 7170",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 7269501,
            "range": "± 190756",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 6607612,
            "range": "± 282949",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 3519562,
            "range": "± 169441",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 6853607,
            "range": "± 3446152",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 483320,
            "range": "± 111492",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6999932,
            "range": "± 1897070",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 73770262,
            "range": "± 11727696",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 2238305,
            "range": "± 204349",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 42686125,
            "range": "± 1877938",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 861238,
            "range": "± 82946",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 80767186,
            "range": "± 3043902",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 838738576,
            "range": "± 158179760",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1068782928,
            "range": "± 113257714",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 1738418941,
            "range": "± 43462955",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 111335267,
            "range": "± 2464838",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 193245569,
            "range": "± 4020248",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 60971967,
            "range": "± 24020827",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 3373226,
            "range": "± 661701",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 4260334,
            "range": "± 2250383",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 2242570,
            "range": "± 798646",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 13432241,
            "range": "± 1055014",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 10364584,
            "range": "± 1232863",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 11431092,
            "range": "± 1045405",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 10216663,
            "range": "± 1220502",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 10662867,
            "range": "± 8114597",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 5605607,
            "range": "± 321614",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 8890932,
            "range": "± 1363533",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 4791693,
            "range": "± 264990",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 50350803,
            "range": "± 9345243",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1656471,
            "range": "± 43070",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 57196041,
            "range": "± 5792869",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 280180,
            "range": "± 5885",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1794049526390,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 200069419,
            "range": "± 32388035",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 540393572,
            "range": "± 33893019",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10425676,
            "range": "± 889169",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 57318546,
            "range": "± 6851822",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 102932720,
            "range": "± 6974847",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 954200471,
            "range": "± 27149344",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9966488,
            "range": "± 3651214",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 30961485,
            "range": "± 3598215",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2300024,
            "range": "± 78694",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1161138,
            "range": "± 37786",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 138693,
            "range": "± 7407",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 311674,
            "range": "± 8693",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 226452,
            "range": "± 8561",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1101585,
            "range": "± 48532",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 69496,
            "range": "± 1686",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 12538,
            "range": "± 363",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 262052,
            "range": "± 6906",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1192081,
            "range": "± 40787",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 108990,
            "range": "± 6012",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 71552,
            "range": "± 1569",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 60144503,
            "range": "± 667737",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1048845,
            "range": "± 49967",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 748567,
            "range": "± 21965",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 58008,
            "range": "± 6528",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 59590522,
            "range": "± 461893",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 983568,
            "range": "± 62394",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 749160,
            "range": "± 25745",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 14196,
            "range": "± 1736",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 6733709,
            "range": "± 266220",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 6204993,
            "range": "± 114136",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 3331296,
            "range": "± 179853",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 6821226,
            "range": "± 1659389",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 284558,
            "range": "± 61729",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5368783,
            "range": "± 2268933",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 67389724,
            "range": "± 9651305",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 1431661,
            "range": "± 177732",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 42198800,
            "range": "± 1452293",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 611369,
            "range": "± 74970",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 74482762,
            "range": "± 1369140",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 784908149,
            "range": "± 158750330",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1281869601,
            "range": "± 32414780",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2864980951,
            "range": "± 33971525",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 197902360,
            "range": "± 2748765",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 318318211,
            "range": "± 2710866",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 79203415,
            "range": "± 35298371",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 7219501,
            "range": "± 319265360",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 5972081,
            "range": "± 2572386",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 5408179,
            "range": "± 126687127",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 25166118,
            "range": "± 1280194",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 20212094,
            "range": "± 2195363",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 22421719,
            "range": "± 1031448",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 20120216,
            "range": "± 2641637",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 18874208,
            "range": "± 18763389",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10087803,
            "range": "± 502245",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 15394244,
            "range": "± 7228126",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 9005132,
            "range": "± 1910783",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 66888356,
            "range": "± 5562672",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2034994,
            "range": "± 163254",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 63634837,
            "range": "± 6593116",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 282535,
            "range": "± 19042",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1794136298782,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 184032965,
            "range": "± 19961752",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 562993368,
            "range": "± 33527879",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10168132,
            "range": "± 1134586",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 57455481,
            "range": "± 5120367",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 106558632,
            "range": "± 8330470",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 951617135,
            "range": "± 13595277",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 10260027,
            "range": "± 6038948",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 32174098,
            "range": "± 4716853",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 4068704,
            "range": "± 112499",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 2136825,
            "range": "± 137042",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 282746,
            "range": "± 15183",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 645309,
            "range": "± 27116",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 366799,
            "range": "± 15031",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1822166,
            "range": "± 135705",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 131872,
            "range": "± 6338",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 34065,
            "range": "± 2754",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 455983,
            "range": "± 14838",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 2094410,
            "range": "± 47735",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 210750,
            "range": "± 19793",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 122905,
            "range": "± 5007",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 102545486,
            "range": "± 1618613",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 2052021,
            "range": "± 158057",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1485640,
            "range": "± 90058",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 144124,
            "range": "± 14684",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 101970890,
            "range": "± 1905980",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2363343,
            "range": "± 146201",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1533818,
            "range": "± 74445",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 54026,
            "range": "± 9436",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 15128053,
            "range": "± 642636",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14206842,
            "range": "± 356581",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 6062103,
            "range": "± 202968",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 9330724,
            "range": "± 1594551",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 632179,
            "range": "± 43436",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5514983,
            "range": "± 3592826",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 86164076,
            "range": "± 13539122",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3488210,
            "range": "± 154843",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43437023,
            "range": "± 5038687",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1366390,
            "range": "± 103513",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 103583884,
            "range": "± 2014218",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1016874854,
            "range": "± 107115886",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1273901758,
            "range": "± 36582992",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2841379977,
            "range": "± 38770682",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 197264742,
            "range": "± 3515251",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 320314871,
            "range": "± 8670749",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 84195119,
            "range": "± 41316288",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 7219762,
            "range": "± 317546962",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 7473540,
            "range": "± 1889943",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 5420270,
            "range": "± 1766634",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 24500619,
            "range": "± 2260540",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 20445491,
            "range": "± 2031418",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 22402244,
            "range": "± 872415",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 19466655,
            "range": "± 1678985",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 21910636,
            "range": "± 12323403",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10232733,
            "range": "± 330999",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 14054284,
            "range": "± 34158533",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 8649366,
            "range": "± 522742",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 68757564,
            "range": "± 6999588",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2000328,
            "range": "± 150718",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 62668898,
            "range": "± 12623062",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 241859,
            "range": "± 17368",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1794228034607,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 81219921,
            "range": "± 8271372",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 348209575,
            "range": "± 21695005",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 6195876,
            "range": "± 1386532",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 32508076,
            "range": "± 2775712",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 62801802,
            "range": "± 22268434",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 698088049,
            "range": "± 64690247",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 5475186,
            "range": "± 6748579",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 19957355,
            "range": "± 5967211",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 4036066,
            "range": "± 132280",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 2056580,
            "range": "± 142871",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 267238,
            "range": "± 20077",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 617766,
            "range": "± 14535",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 348675,
            "range": "± 16774",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1807611,
            "range": "± 79390",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 125356,
            "range": "± 7568",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 27805,
            "range": "± 2508",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 425537,
            "range": "± 23048",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1982827,
            "range": "± 77497",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 196464,
            "range": "± 80752",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 121305,
            "range": "± 7074",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 100978820,
            "range": "± 1394315",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 2002300,
            "range": "± 130795",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1446549,
            "range": "± 82029",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 137416,
            "range": "± 12321",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 102704272,
            "range": "± 3478533",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2287851,
            "range": "± 146048",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1418321,
            "range": "± 59633",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 48540,
            "range": "± 6286",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 14663090,
            "range": "± 1399654",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 13762275,
            "range": "± 316261",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5960119,
            "range": "± 318391",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 9426782,
            "range": "± 1610208",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 571019,
            "range": "± 48954",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 7688093,
            "range": "± 2035454",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 79875740,
            "range": "± 11145516",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3112636,
            "range": "± 301831",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43486265,
            "range": "± 9014593",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1371647,
            "range": "± 184208",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 99037314,
            "range": "± 3939194",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1193743188,
            "range": "± 142239446",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 943712681,
            "range": "± 177618456",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 1774705499,
            "range": "± 33917032",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 112343875,
            "range": "± 14413978",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 199799095,
            "range": "± 9754809",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 62281991,
            "range": "± 15641161",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 3474396,
            "range": "± 682397",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 5731735,
            "range": "± 16434668",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 2858696,
            "range": "± 596114",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 14125230,
            "range": "± 970870",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 11662371,
            "range": "± 1006380",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 12072222,
            "range": "± 1838536",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 11011652,
            "range": "± 1377815",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 12071077,
            "range": "± 10785761",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 6148481,
            "range": "± 462280",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 10573479,
            "range": "± 10318064",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 4774008,
            "range": "± 226623",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 57008757,
            "range": "± 3558083",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1652956,
            "range": "± 84447",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 58458202,
            "range": "± 13533379",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 285143,
            "range": "± 12400",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1794312778577,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 157568607,
            "range": "± 14950803",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 532638665,
            "range": "± 22381300",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 11266494,
            "range": "± 967105",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 62763220,
            "range": "± 2567931",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 75090923,
            "range": "± 2592993",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 814785029,
            "range": "± 22841725",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 8647872,
            "range": "± 3821849",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 29579557,
            "range": "± 4068767",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3059322,
            "range": "± 120638",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1514166,
            "range": "± 108186",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 207836,
            "range": "± 13724",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 456197,
            "range": "± 11596",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 279833,
            "range": "± 5625",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1465782,
            "range": "± 37111",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 94099,
            "range": "± 4175",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 27790,
            "range": "± 963",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 344039,
            "range": "± 17698",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1686078,
            "range": "± 143323",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 149495,
            "range": "± 15647",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 102665,
            "range": "± 2634",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 72786100,
            "range": "± 667365",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1696577,
            "range": "± 147882",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1052481,
            "range": "± 75017",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 136397,
            "range": "± 6773",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 73355706,
            "range": "± 334570",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1658843,
            "range": "± 70429",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1071630,
            "range": "± 29384",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 45534,
            "range": "± 7685",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 10174056,
            "range": "± 304038",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 9393349,
            "range": "± 200923",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 4497300,
            "range": "± 212911",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 6551860,
            "range": "± 1562918",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 526519,
            "range": "± 52779",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5910007,
            "range": "± 2935880",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 76016623,
            "range": "± 14395360",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 2659503,
            "range": "± 396384",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 41973904,
            "range": "± 5161228",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1015691,
            "range": "± 92809",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 90550528,
            "range": "± 6499683",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 918294027,
            "range": "± 188930394",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1395442442,
            "range": "± 47630510",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2922583974,
            "range": "± 50484480",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 203978300,
            "range": "± 14422580",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 324169583,
            "range": "± 9817347",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 76248056,
            "range": "± 51092030",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5680997,
            "range": "± 3465691",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 9023330,
            "range": "± 2266355",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3261839,
            "range": "± 929230",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 25916075,
            "range": "± 2132288",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 20867779,
            "range": "± 2912599",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 24148358,
            "range": "± 1601835",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 20238906,
            "range": "± 1622095",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 19937624,
            "range": "± 12607172",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10233677,
            "range": "± 422647",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 16549494,
            "range": "± 11017464",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 8906290,
            "range": "± 613370",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 69668656,
            "range": "± 15084255",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2238762,
            "range": "± 155095",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 69529561,
            "range": "± 4627447",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 353201,
            "range": "± 24086",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1794397912190,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 129293969,
            "range": "± 9405936",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 435741875,
            "range": "± 22740013",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 7716311,
            "range": "± 793491",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 39908963,
            "range": "± 5091095",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 80033321,
            "range": "± 23334874",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 913391168,
            "range": "± 363241136",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 15633685,
            "range": "± 11464201",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 23310245,
            "range": "± 6153616",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 4022012,
            "range": "± 166223",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1990749,
            "range": "± 172933",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 280134,
            "range": "± 42605",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 624049,
            "range": "± 11569",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 362272,
            "range": "± 13756",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1705505,
            "range": "± 85997",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 130392,
            "range": "± 5345",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 27651,
            "range": "± 2654",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 438072,
            "range": "± 20339",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 2016098,
            "range": "± 79165",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 196330,
            "range": "± 18074",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 123227,
            "range": "± 5745",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 101538919,
            "range": "± 1816885",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 2022077,
            "range": "± 367297",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1377557,
            "range": "± 74453",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 143623,
            "range": "± 19226",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 102742697,
            "range": "± 5585085",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2612379,
            "range": "± 128195",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1450454,
            "range": "± 84866",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 55794,
            "range": "± 9310",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 14867902,
            "range": "± 1392085",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 13921007,
            "range": "± 421119",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 6213511,
            "range": "± 519533",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 10709133,
            "range": "± 2436556",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 642503,
            "range": "± 86899",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6648505,
            "range": "± 2223742",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 86828396,
            "range": "± 13277725",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3352502,
            "range": "± 380433",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43633592,
            "range": "± 2550928",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1507915,
            "range": "± 202732",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 101841811,
            "range": "± 1138283",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1071857634,
            "range": "± 227848876",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1044489861,
            "range": "± 59034179",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2137164098,
            "range": "± 22085909",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 138428610,
            "range": "± 2198429",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 240666431,
            "range": "± 11797663",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 64020202,
            "range": "± 81225043",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5476255,
            "range": "± 970802",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 5233219,
            "range": "± 2887377",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 4215905,
            "range": "± 761573",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 18252783,
            "range": "± 1181033",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 14289432,
            "range": "± 1419092",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 15911835,
            "range": "± 1526286",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 14105927,
            "range": "± 1162465",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 14073434,
            "range": "± 11941278",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 7452970,
            "range": "± 368131",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 12041005,
            "range": "± 2259528",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 6399853,
            "range": "± 242104",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 65290616,
            "range": "± 1844658",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1863248,
            "range": "± 75651",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 64311337,
            "range": "± 6238165",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 293341,
            "range": "± 29107",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1794485862644,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 102775530,
            "range": "± 5018872",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 460976154,
            "range": "± 33228254",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 8236703,
            "range": "± 430462",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 40646044,
            "range": "± 1241337",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 193987719,
            "range": "± 959547",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 1424512307,
            "range": "± 46199068",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 7487456,
            "range": "± 1893564",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 28962422,
            "range": "± 3001839",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2452292,
            "range": "± 93430",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1210966,
            "range": "± 111152",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 162462,
            "range": "± 17385",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 377324,
            "range": "± 29322",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 247400,
            "range": "± 13875",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1206315,
            "range": "± 52046",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 79278,
            "range": "± 5861",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 16365,
            "range": "± 699",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 300594,
            "range": "± 30135",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1238524,
            "range": "± 57042",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 120655,
            "range": "± 15904",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 77058,
            "range": "± 9955",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 62392848,
            "range": "± 843123",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1342186,
            "range": "± 223564",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 935305,
            "range": "± 41537",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 132405,
            "range": "± 18017",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 66106404,
            "range": "± 1912954",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1120372,
            "range": "± 109087",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 986033,
            "range": "± 47066",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 49425,
            "range": "± 4165",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 7528686,
            "range": "± 232023",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 6749127,
            "range": "± 165126",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 3636910,
            "range": "± 273443",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7131754,
            "range": "± 2882912",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 431015,
            "range": "± 125475",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6531552,
            "range": "± 3412169",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 68315547,
            "range": "± 7645169",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 2114540,
            "range": "± 450879",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 42582184,
            "range": "± 6390762",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 794063,
            "range": "± 94084",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 77899735,
            "range": "± 1764672",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 769608466,
            "range": "± 137522538",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1334197492,
            "range": "± 35367787",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2877644607,
            "range": "± 42359957",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 199748255,
            "range": "± 11947198",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 321637606,
            "range": "± 11000942",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 86754117,
            "range": "± 84565049",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5052832,
            "range": "± 1921258",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 8756389,
            "range": "± 20768917",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3694496,
            "range": "± 1137842",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 25695582,
            "range": "± 2899670",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 20703072,
            "range": "± 2318586",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 22493078,
            "range": "± 1633748",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 20649497,
            "range": "± 1340463",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 20480737,
            "range": "± 10837522",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10389734,
            "range": "± 469855",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 15241560,
            "range": "± 28417080",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 8991569,
            "range": "± 532369",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 66004042,
            "range": "± 4609882",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2262965,
            "range": "± 179986",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 69167258,
            "range": "± 3937269",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 371335,
            "range": "± 26066",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1794571656253,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 128947335,
            "range": "± 7185626",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 436246024,
            "range": "± 21213317",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 7582548,
            "range": "± 952340",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 40216848,
            "range": "± 3590578",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 77326764,
            "range": "± 38489343",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 770689987,
            "range": "± 18664870",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 7343253,
            "range": "± 6549487",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 24765742,
            "range": "± 6550332",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3063355,
            "range": "± 122774",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1500821,
            "range": "± 76352",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 212849,
            "range": "± 5687",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 460546,
            "range": "± 14722",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 286883,
            "range": "± 8273",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1462884,
            "range": "± 99156",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 97429,
            "range": "± 10609",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 32595,
            "range": "± 2189",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 342805,
            "range": "± 30214",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1657415,
            "range": "± 179178",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 145207,
            "range": "± 10895",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 103298,
            "range": "± 1968",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 70907563,
            "range": "± 943305",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1662670,
            "range": "± 106169",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1032924,
            "range": "± 29005",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 138027,
            "range": "± 9960",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 71853494,
            "range": "± 807655",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1636116,
            "range": "± 36424",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1033167,
            "range": "± 31261",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 55203,
            "range": "± 3882",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 10284419,
            "range": "± 222885",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 9382876,
            "range": "± 124441",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 4944579,
            "range": "± 392688",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 6629315,
            "range": "± 1784732",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 518638,
            "range": "± 38310",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5352585,
            "range": "± 1765420",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 70858411,
            "range": "± 12611694",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 2902557,
            "range": "± 252191",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 42888521,
            "range": "± 3005543",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1107856,
            "range": "± 95408",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 94440080,
            "range": "± 3050996",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1002193143,
            "range": "± 112745480",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1277646415,
            "range": "± 40626343",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2970552434,
            "range": "± 24452350",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 194357279,
            "range": "± 4378114",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 330406890,
            "range": "± 2699589",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 62277162,
            "range": "± 38605306",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5463325,
            "range": "± 1177294",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 8898846,
            "range": "± 16481136",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3344505,
            "range": "± 695015",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 23591327,
            "range": "± 1045238",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 17131551,
            "range": "± 1695070",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 17581006,
            "range": "± 615372",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 16615979,
            "range": "± 2131840",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 15348704,
            "range": "± 6713633",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 9359439,
            "range": "± 234011",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 13856978,
            "range": "± 26182956",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 7687604,
            "range": "± 499347",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 57131737,
            "range": "± 5000648",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2814845,
            "range": "± 222658",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 53016315,
            "range": "± 11282026",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 366562,
            "range": "± 18840",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1794655425372,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 82184349,
            "range": "± 4977871",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 350572434,
            "range": "± 32833950",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 5605944,
            "range": "± 1161959",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 32279055,
            "range": "± 2470118",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 69504173,
            "range": "± 70750052",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 680451783,
            "range": "± 65845453",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 5679564,
            "range": "± 3040089",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 20830648,
            "range": "± 3875827",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2739859,
            "range": "± 50322",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 2336300,
            "range": "± 191626",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 272799,
            "range": "± 33658",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 558016,
            "range": "± 42610",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 505539,
            "range": "± 14353",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 2313682,
            "range": "± 164085",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 176983,
            "range": "± 9252",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 36197,
            "range": "± 2417",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 537035,
            "range": "± 17263",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 2700067,
            "range": "± 249168",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 187441,
            "range": "± 18677",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 127728,
            "range": "± 4442",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 115176055,
            "range": "± 3783731",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 2489398,
            "range": "± 599979",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1386501,
            "range": "± 80883",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 183988,
            "range": "± 25282",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 111845630,
            "range": "± 5645062",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2471759,
            "range": "± 118450",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1408826,
            "range": "± 79628",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 65478,
            "range": "± 8961",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 10713781,
            "range": "± 426997",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 9565245,
            "range": "± 136248",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 4760063,
            "range": "± 236476",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 10993747,
            "range": "± 3471887",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 628548,
            "range": "± 43766",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6484598,
            "range": "± 2006949",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 86847611,
            "range": "± 11450310",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3206799,
            "range": "± 278200",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 44023962,
            "range": "± 2417232",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1301059,
            "range": "± 84303",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 117324648,
            "range": "± 6196555",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1084245311,
            "range": "± 132289992",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1063490471,
            "range": "± 45457960",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2164441324,
            "range": "± 26190295",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 140137751,
            "range": "± 1020999",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 243104793,
            "range": "± 2561219",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 69537568,
            "range": "± 17622745",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 3106129,
            "range": "± 1667715",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 8145857,
            "range": "± 16027161",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3153171,
            "range": "± 852479",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 17914898,
            "range": "± 1206848",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 14343885,
            "range": "± 1001036",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 15218942,
            "range": "± 1510361",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 14183919,
            "range": "± 577897",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 14018382,
            "range": "± 5667609",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 7186363,
            "range": "± 593428",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 11743803,
            "range": "± 22014554",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 6633794,
            "range": "± 374319",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 63968501,
            "range": "± 4024360",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1740053,
            "range": "± 114911",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 64433131,
            "range": "± 5093729",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 314215,
            "range": "± 3100",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1794743860745,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 127386144,
            "range": "± 15221576",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 421926944,
            "range": "± 47374411",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 7496425,
            "range": "± 1855854",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 44692016,
            "range": "± 8320629",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 106351017,
            "range": "± 38806197",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 947526553,
            "range": "± 172237606",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 10260703,
            "range": "± 7160377",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 27591660,
            "range": "± 7407106",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2345499,
            "range": "± 45792",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 2065817,
            "range": "± 122122",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 240500,
            "range": "± 17147",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 581833,
            "range": "± 27094",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 482526,
            "range": "± 22791",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 2270298,
            "range": "± 170940",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 162122,
            "range": "± 7358",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 40427,
            "range": "± 9548",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 537841,
            "range": "± 14673",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 2073048,
            "range": "± 132189",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 185975,
            "range": "± 20388",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 106835,
            "range": "± 8814",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 103118583,
            "range": "± 4818126",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 2072144,
            "range": "± 239877",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1642716,
            "range": "± 492730",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 158486,
            "range": "± 23256",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 105238154,
            "range": "± 5703237",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2151996,
            "range": "± 171435",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1417191,
            "range": "± 363604",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 57174,
            "range": "± 14722",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 9947436,
            "range": "± 126015",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 9110608,
            "range": "± 245165",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 3927521,
            "range": "± 220469",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 8736605,
            "range": "± 2001693",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 588527,
            "range": "± 80733",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 7162643,
            "range": "± 3863296",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 83664691,
            "range": "± 10971780",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 2970881,
            "range": "± 363981",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43364906,
            "range": "± 2813973",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1104571,
            "range": "± 98741",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 118983769,
            "range": "± 9478576",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 968823933,
            "range": "± 84773381",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1309994841,
            "range": "± 38412144",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2900338794,
            "range": "± 45663493",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 201474082,
            "range": "± 11179287",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 325455488,
            "range": "± 11374361",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 147146942,
            "range": "± 89187384",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 4220073,
            "range": "± 1395202",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 8229619,
            "range": "± 2792216",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 2671323,
            "range": "± 1369316",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 25580515,
            "range": "± 2154516",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 20703786,
            "range": "± 2922908",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 24050907,
            "range": "± 1556091",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 19909067,
            "range": "± 3178114",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 19836985,
            "range": "± 7140925",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 10119554,
            "range": "± 822477",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 15121083,
            "range": "± 34570676",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 9103260,
            "range": "± 782803",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 63229038,
            "range": "± 14066665",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2119243,
            "range": "± 94992",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 66771662,
            "range": "± 15827609",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 342624,
            "range": "± 14782",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1794832475847,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 115140854,
            "range": "± 8155746",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 538831909,
            "range": "± 12241907",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 9598882,
            "range": "± 570401",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 47921178,
            "range": "± 4010505",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 65307362,
            "range": "± 5620084",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 904223299,
            "range": "± 92074292",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 7349163,
            "range": "± 7061777",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 26014511,
            "range": "± 2373735",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2439899,
            "range": "± 129290",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1139718,
            "range": "± 52851",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 143109,
            "range": "± 5257",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 325697,
            "range": "± 6204",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 240321,
            "range": "± 7282",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1153719,
            "range": "± 39523",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 74493,
            "range": "± 2898",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 13229,
            "range": "± 412",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 277367,
            "range": "± 19980",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1240210,
            "range": "± 36938",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 117383,
            "range": "± 5149",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 73524,
            "range": "± 2263",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 63467292,
            "range": "± 462868",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1112888,
            "range": "± 212490",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 763866,
            "range": "± 24602",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 59845,
            "range": "± 10431",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 62846751,
            "range": "± 624528",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1093849,
            "range": "± 123184",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 784993,
            "range": "± 40711",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 19049,
            "range": "± 2856",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 7103486,
            "range": "± 219195",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 6642796,
            "range": "± 149083",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 3509735,
            "range": "± 171808",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7078741,
            "range": "± 1576631",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 321339,
            "range": "± 64255",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5776510,
            "range": "± 3045496",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 70222271,
            "range": "± 8810809",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 1583411,
            "range": "± 241100",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 38001517,
            "range": "± 7039212",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 666022,
            "range": "± 96215",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 74898172,
            "range": "± 1052932",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 838838356,
            "range": "± 130906010",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1079438103,
            "range": "± 56675083",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2172373333,
            "range": "± 29965261",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 143472640,
            "range": "± 9968280",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 250096851,
            "range": "± 13322923",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 61719963,
            "range": "± 46078436",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5606267,
            "range": "± 1482215",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 8006388,
            "range": "± 21550615",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 2701656,
            "range": "± 943443",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 17993588,
            "range": "± 2765535",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 14475550,
            "range": "± 1312359",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 15774991,
            "range": "± 1075955",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 14031548,
            "range": "± 1249615",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 14436442,
            "range": "± 15357821",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 7315156,
            "range": "± 442882",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 12881916,
            "range": "± 6376774",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 6349034,
            "range": "± 192028",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 65706861,
            "range": "± 6743930",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1955061,
            "range": "± 307721",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 64669266,
            "range": "± 5747357",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 311469,
            "range": "± 5998",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1794920095536,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 181696621,
            "range": "± 12467707",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 553253974,
            "range": "± 57672194",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 9877821,
            "range": "± 1112666",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 57519045,
            "range": "± 3659498",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 103188778,
            "range": "± 7449658",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 918062137,
            "range": "± 14771739",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9791388,
            "range": "± 3879358",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 28368742,
            "range": "± 3224548",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 4007789,
            "range": "± 103860",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 2015963,
            "range": "± 93141",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 278023,
            "range": "± 30209",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 688485,
            "range": "± 21228",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 383408,
            "range": "± 10954",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1807867,
            "range": "± 68705",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 132439,
            "range": "± 12012",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 29332,
            "range": "± 1716",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 459000,
            "range": "± 22151",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 2075233,
            "range": "± 70875",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 197094,
            "range": "± 21439",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 130277,
            "range": "± 5244",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 100257565,
            "range": "± 4743193",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 2248011,
            "range": "± 278070",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1577840,
            "range": "± 82710",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 152045,
            "range": "± 14021",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 100701264,
            "range": "± 1576120",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2532985,
            "range": "± 159167",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1510251,
            "range": "± 76602",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 67782,
            "range": "± 9827",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 15692332,
            "range": "± 780326",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14486631,
            "range": "± 412447",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 6310470,
            "range": "± 514797",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7569108,
            "range": "± 1650936",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 655888,
            "range": "± 62520",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6911450,
            "range": "± 3229761",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 87828244,
            "range": "± 10635587",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3484364,
            "range": "± 314618",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43780710,
            "range": "± 3657345",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1537240,
            "range": "± 75021",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 107107515,
            "range": "± 2196724",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1196423272,
            "range": "± 115296511",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1226030146,
            "range": "± 33424496",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2956894943,
            "range": "± 27077897",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 194350066,
            "range": "± 8073916",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 326839344,
            "range": "± 7407770",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 89652854,
            "range": "± 42943616",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5224569,
            "range": "± 1121386",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 9043317,
            "range": "± 36353166",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3291694,
            "range": "± 924979",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 23111459,
            "range": "± 890289",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 16703833,
            "range": "± 2049938",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 17617404,
            "range": "± 3505795",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 16265111,
            "range": "± 596377",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 15799142,
            "range": "± 12926921",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 9033440,
            "range": "± 767111",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 13814780,
            "range": "± 4775328",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 7559224,
            "range": "± 429980",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 52422899,
            "range": "± 5508839",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2546290,
            "range": "± 915435",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 51346371,
            "range": "± 6926943",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 292443,
            "range": "± 24992",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1795005950812,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 186792191,
            "range": "± 17969669",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 550018394,
            "range": "± 39537397",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10330649,
            "range": "± 874272",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 58360125,
            "range": "± 14013791",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 106558772,
            "range": "± 2410141",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 951435904,
            "range": "± 31832095",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9862496,
            "range": "± 4054019",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 31097864,
            "range": "± 3921355",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3990334,
            "range": "± 107226",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 2027860,
            "range": "± 136328",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 283422,
            "range": "± 114515",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 585421,
            "range": "± 11421",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 367719,
            "range": "± 8629",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1829649,
            "range": "± 158868",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 121963,
            "range": "± 5544",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 39795,
            "range": "± 2048",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 441548,
            "range": "± 11540",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 2175118,
            "range": "± 76062",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 183751,
            "range": "± 24467",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 136155,
            "range": "± 3838",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 90037853,
            "range": "± 1823724",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 2174668,
            "range": "± 104475",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1255245,
            "range": "± 54586",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 151628,
            "range": "± 20706",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 91506558,
            "range": "± 1318644",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2088527,
            "range": "± 38976",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1299701,
            "range": "± 22937",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 64575,
            "range": "± 6844",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 13368187,
            "range": "± 458893",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 12204336,
            "range": "± 134002",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 6312717,
            "range": "± 283205",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 8720497,
            "range": "± 2765905",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 689010,
            "range": "± 89954",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6585583,
            "range": "± 2225199",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 84920036,
            "range": "± 10892421",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3451451,
            "range": "± 371544",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 42734467,
            "range": "± 4214653",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1367802,
            "range": "± 110955",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 110147681,
            "range": "± 3256216",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1058332569,
            "range": "± 143273101",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1057971670,
            "range": "± 31553233",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2245058921,
            "range": "± 23242904",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 139979965,
            "range": "± 8887548",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 246428969,
            "range": "± 2592831",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 58226660,
            "range": "± 36723552",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 6836940,
            "range": "± 317378079",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 6811763,
            "range": "± 26735593",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 2617185,
            "range": "± 111252603",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 15863252,
            "range": "± 1138255",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 12163531,
            "range": "± 630317",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 12097697,
            "range": "± 1119646",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 11980038,
            "range": "± 750506",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 11775601,
            "range": "± 2550006",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 6652500,
            "range": "± 590836",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 10052420,
            "range": "± 1670300",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 5580357,
            "range": "± 354593",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 50940082,
            "range": "± 4931253",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2256610,
            "range": "± 374744",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 52075932,
            "range": "± 12264014",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 317721,
            "range": "± 22154",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1795091827144,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 127972654,
            "range": "± 6678713",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 425406664,
            "range": "± 27399169",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 7487721,
            "range": "± 632068",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 40478738,
            "range": "± 2378279",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 74095201,
            "range": "± 6379183",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 809272746,
            "range": "± 304133068",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 8992478,
            "range": "± 9268911",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 63007818,
            "range": "± 29139033",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 4022670,
            "range": "± 113640",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 2093915,
            "range": "± 78478",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 278235,
            "range": "± 11983",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 636010,
            "range": "± 25259",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 351647,
            "range": "± 16883",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1726460,
            "range": "± 95062",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 127670,
            "range": "± 5524",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 29457,
            "range": "± 1638",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 452806,
            "range": "± 45145",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 2062308,
            "range": "± 129667",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 197920,
            "range": "± 17233",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 122176,
            "range": "± 23418",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 103903744,
            "range": "± 2717400",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 2082715,
            "range": "± 251607",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1430920,
            "range": "± 66011",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 145616,
            "range": "± 13296",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 103005416,
            "range": "± 2025251",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2407094,
            "range": "± 166963",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1452350,
            "range": "± 124624",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 50003,
            "range": "± 12743",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 14551811,
            "range": "± 558121",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14190116,
            "range": "± 1385059",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 6377289,
            "range": "± 403833",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 8619286,
            "range": "± 2346986",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 589852,
            "range": "± 52014",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6583690,
            "range": "± 1914950",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 78299021,
            "range": "± 11073711",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3186803,
            "range": "± 690826",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43251316,
            "range": "± 3390870",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1343355,
            "range": "± 178186",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 99219342,
            "range": "± 933104",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 982381715,
            "range": "± 112237996",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1388046490,
            "range": "± 72026124",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 3102734228,
            "range": "± 68706404",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 202791472,
            "range": "± 11921425",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 320922502,
            "range": "± 19743491",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 118827245,
            "range": "± 85779695",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5393610,
            "range": "± 1318602",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 8048478,
            "range": "± 16142178",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 2951701,
            "range": "± 646516",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 23849125,
            "range": "± 1970134",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 19590187,
            "range": "± 3314549",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 20354728,
            "range": "± 1361236",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 18241231,
            "range": "± 1565669",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 20119595,
            "range": "± 20506837",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 9974196,
            "range": "± 753630",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 16719573,
            "range": "± 2284116",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 8172077,
            "range": "± 793221",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 68968136,
            "range": "± 7215749",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2452419,
            "range": "± 154674",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 71275849,
            "range": "± 12584840",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 376550,
            "range": "± 24140",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1795178299956,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 139392927,
            "range": "± 16256597",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 579109818,
            "range": "± 14184150",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10854947,
            "range": "± 825107",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 54898571,
            "range": "± 2933199",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 81709411,
            "range": "± 6827985",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 949768462,
            "range": "± 13601834",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 8233324,
            "range": "± 7432037",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 41505562,
            "range": "± 5664510",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2970492,
            "range": "± 85953",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 2605469,
            "range": "± 152422",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 299382,
            "range": "± 18437",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 620382,
            "range": "± 28412",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 565107,
            "range": "± 18992",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 2649548,
            "range": "± 121739",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 186916,
            "range": "± 7678",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 39949,
            "range": "± 1340",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 602295,
            "range": "± 31247",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 2887394,
            "range": "± 248291",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 205557,
            "range": "± 33767",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 143084,
            "range": "± 3775",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 118068646,
            "range": "± 3695728",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 2696400,
            "range": "± 349838",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1452903,
            "range": "± 56450",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 189834,
            "range": "± 17926",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 121741952,
            "range": "± 2720295",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2715530,
            "range": "± 124656",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1516496,
            "range": "± 75357",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 72737,
            "range": "± 10476",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 12360037,
            "range": "± 466529",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 11015682,
            "range": "± 96714",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 5140718,
            "range": "± 374723",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 9788411,
            "range": "± 2593582",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 684460,
            "range": "± 70620",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6934838,
            "range": "± 2660567",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 92112182,
            "range": "± 9113047",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 4028400,
            "range": "± 413230",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43690290,
            "range": "± 4190588",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1660418,
            "range": "± 203439",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 127674764,
            "range": "± 6212351",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1232516088,
            "range": "± 134422033",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1274204359,
            "range": "± 40158023",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 3037549590,
            "range": "± 26107193",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 195160898,
            "range": "± 2916877",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 337670584,
            "range": "± 10233104",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 110917245,
            "range": "± 83147176",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5524402,
            "range": "± 1102802",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 9493488,
            "range": "± 15725937",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3769628,
            "range": "± 575978",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 24100515,
            "range": "± 1183187",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 17309284,
            "range": "± 1764934",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 18030796,
            "range": "± 790328",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 16602621,
            "range": "± 1647560",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 16457281,
            "range": "± 17587312",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 9475092,
            "range": "± 337346",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 13360375,
            "range": "± 1794203",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 7696215,
            "range": "± 373766",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 56673900,
            "range": "± 3777797",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2797663,
            "range": "± 195948",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 56132199,
            "range": "± 5539676",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 376827,
            "range": "± 27095",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1795263172127,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 123068901,
            "range": "± 14916964",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 534334476,
            "range": "± 16445314",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 9642776,
            "range": "± 684373",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 49078917,
            "range": "± 3627145",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 69795944,
            "range": "± 16122533",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 913141492,
            "range": "± 19476024",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9858411,
            "range": "± 6154080",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 25156423,
            "range": "± 4465167",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3866717,
            "range": "± 258942",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 2001998,
            "range": "± 120318",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 277358,
            "range": "± 21185",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 618007,
            "range": "± 10197",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 361060,
            "range": "± 9417",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1812130,
            "range": "± 89584",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 130592,
            "range": "± 4119",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 27419,
            "range": "± 2080",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 433689,
            "range": "± 22988",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1983319,
            "range": "± 65571",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 200980,
            "range": "± 16682",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 122898,
            "range": "± 8147",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 109892862,
            "range": "± 1671389",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 2011545,
            "range": "± 341030",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1463389,
            "range": "± 86339",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 141228,
            "range": "± 19762",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 110366338,
            "range": "± 1341262",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2496292,
            "range": "± 115528",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1527674,
            "range": "± 88349",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 55358,
            "range": "± 9540",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 14421780,
            "range": "± 728810",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 14002240,
            "range": "± 276297",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 6009934,
            "range": "± 274815",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7398102,
            "range": "± 2093697",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 596152,
            "range": "± 110224",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 7082957,
            "range": "± 2210461",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 82203365,
            "range": "± 11190742",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3208651,
            "range": "± 777393",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43511793,
            "range": "± 3549429",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1343338,
            "range": "± 211340",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 98332847,
            "range": "± 1399283",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1199888349,
            "range": "± 159503328",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1078390595,
            "range": "± 77585128",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 1705399236,
            "range": "± 151208249",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 105690675,
            "range": "± 12054359",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 186859636,
            "range": "± 5232949",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 58026639,
            "range": "± 16029509",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 2787669,
            "range": "± 443192",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 5745534,
            "range": "± 15219685",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 2091381,
            "range": "± 1108162",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 13451168,
            "range": "± 1078121",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 10127648,
            "range": "± 1057562",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 10905403,
            "range": "± 758438",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 9562780,
            "range": "± 704835",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 10695364,
            "range": "± 4775665",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 5315030,
            "range": "± 231522",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 9707752,
            "range": "± 2647061",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 3931832,
            "range": "± 310801",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 57502539,
            "range": "± 5259295",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 954207,
            "range": "± 144451",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 54499893,
            "range": "± 4149782",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 175129,
            "range": "± 63321",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1795350335484,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 135447799,
            "range": "± 12272452",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 604335877,
            "range": "± 25263338",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10966668,
            "range": "± 722057",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 56367975,
            "range": "± 3746986",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 91650541,
            "range": "± 7981599",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 1050870475,
            "range": "± 46892720",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 10597217,
            "range": "± 7817868",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 33918849,
            "range": "± 6881782",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3850441,
            "range": "± 217740",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1991803,
            "range": "± 120088",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 265875,
            "range": "± 109603",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 561399,
            "range": "± 11974",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 366323,
            "range": "± 8960",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1910422,
            "range": "± 106833",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 121909,
            "range": "± 6617",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 35272,
            "range": "± 1832",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 436700,
            "range": "± 23293",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 2235474,
            "range": "± 86240",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 185768,
            "range": "± 11929",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 132347,
            "range": "± 4233",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 91836530,
            "range": "± 1147248",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 2070649,
            "range": "± 397766",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1285532,
            "range": "± 17313",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 152439,
            "range": "± 13156",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 92270892,
            "range": "± 665188",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2056564,
            "range": "± 75701",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1278691,
            "range": "± 48733",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 55118,
            "range": "± 8509",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 13027139,
            "range": "± 434465",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 12229196,
            "range": "± 283348",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 6343388,
            "range": "± 314990",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 8932697,
            "range": "± 1492740",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 609748,
            "range": "± 43796",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 7077946,
            "range": "± 4221178",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 86594468,
            "range": "± 12649419",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 3058146,
            "range": "± 258431",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43182556,
            "range": "± 2046565",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1143090,
            "range": "± 109522",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 105141745,
            "range": "± 3022990",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1132173386,
            "range": "± 216334156",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1046413955,
            "range": "± 55761112",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2194223310,
            "range": "± 44221143",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 139740104,
            "range": "± 2272023",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 241745424,
            "range": "± 2839949",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 58869139,
            "range": "± 24263117",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 8118608,
            "range": "± 316190345",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 6568688,
            "range": "± 21205467",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3351895,
            "range": "± 888754",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 18160743,
            "range": "± 1408282",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 14787626,
            "range": "± 1364550",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 15620731,
            "range": "± 2247409",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 14098837,
            "range": "± 1169292",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 13716257,
            "range": "± 15076561",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 7249446,
            "range": "± 366306",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 12072849,
            "range": "± 17911791",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 6440034,
            "range": "± 306520",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 65163780,
            "range": "± 3123542",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1828145,
            "range": "± 130479",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 59580717,
            "range": "± 6884977",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 305697,
            "range": "± 11401",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1795442940295,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 127506520,
            "range": "± 16504877",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 441630575,
            "range": "± 31368137",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 7439298,
            "range": "± 997252",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 41692367,
            "range": "± 23104188",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 159530097,
            "range": "± 59773631",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 1228506277,
            "range": "± 433277443",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 25979459,
            "range": "± 46517179",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 30997126,
            "range": "± 26397992",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2227499,
            "range": "± 41761",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 2010119,
            "range": "± 172239",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 265247,
            "range": "± 36996",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 416360,
            "range": "± 33062",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 506007,
            "range": "± 28868",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1947148,
            "range": "± 186470",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 202041,
            "range": "± 24208",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 34868,
            "range": "± 2937",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 547093,
            "range": "± 28487",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1973929,
            "range": "± 146908",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 215089,
            "range": "± 27793",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 86082,
            "range": "± 7200",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 46563086,
            "range": "± 5728146",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 2044012,
            "range": "± 370099",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1386468,
            "range": "± 210020",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 137432,
            "range": "± 12669",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 45735760,
            "range": "± 3963897",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2106757,
            "range": "± 81191",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1446614,
            "range": "± 290441",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 48318,
            "range": "± 3144",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 9457927,
            "range": "± 164606",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 8200648,
            "range": "± 71655",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 3510030,
            "range": "± 131324",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 9479491,
            "range": "± 2330696",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 635864,
            "range": "± 43199",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5886916,
            "range": "± 2412952",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 83266848,
            "range": "± 9451701",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 2785412,
            "range": "± 238761",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 41757376,
            "range": "± 4466955",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 993161,
            "range": "± 100138",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 109625396,
            "range": "± 4011174",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 861558015,
            "range": "± 77512643",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1310019341,
            "range": "± 46185057",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 3091752947,
            "range": "± 28587683",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 200471244,
            "range": "± 2577179",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 343156331,
            "range": "± 6348667",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 65564119,
            "range": "± 78629284",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5920647,
            "range": "± 7401539",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 8121082,
            "range": "± 34111074",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 4357180,
            "range": "± 1028958",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 23725581,
            "range": "± 813509",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 17583429,
            "range": "± 1715708",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 18018381,
            "range": "± 674026",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 16570054,
            "range": "± 2197475",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 16175234,
            "range": "± 3142340",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 9309796,
            "range": "± 218539",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 13181207,
            "range": "± 27582389",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 7923754,
            "range": "± 232097",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 55619956,
            "range": "± 8318597",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2712335,
            "range": "± 264417",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 58426883,
            "range": "± 4024108",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 375126,
            "range": "± 14593",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1795531444003,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 102030093,
            "range": "± 12378421",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 486441887,
            "range": "± 14254836",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 8604354,
            "range": "± 1054587",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 41793505,
            "range": "± 1413805",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 61567452,
            "range": "± 6613179",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 843690260,
            "range": "± 76161940",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 6191367,
            "range": "± 2627419",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 26585641,
            "range": "± 3419372",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2476069,
            "range": "± 77906",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1225206,
            "range": "± 66364",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 167947,
            "range": "± 12079",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 371612,
            "range": "± 31218",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 250341,
            "range": "± 7877",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1169388,
            "range": "± 41139",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 80483,
            "range": "± 43236",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 16939,
            "range": "± 1490",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 296905,
            "range": "± 15060",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1261391,
            "range": "± 76376",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 124252,
            "range": "± 68129",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 76377,
            "range": "± 17260",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 63065186,
            "range": "± 1008905",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1390041,
            "range": "± 241956",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 936720,
            "range": "± 39869",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 133251,
            "range": "± 12256",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 63409901,
            "range": "± 1337751",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1109109,
            "range": "± 65487",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 985793,
            "range": "± 46413",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 45398,
            "range": "± 4900",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 7460452,
            "range": "± 155665",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 6743554,
            "range": "± 110266",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 3585505,
            "range": "± 760621",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7453329,
            "range": "± 1507078",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 402173,
            "range": "± 50782",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6918184,
            "range": "± 2179699",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 68613050,
            "range": "± 7986710",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 1991268,
            "range": "± 267348",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 42798869,
            "range": "± 1560526",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 858773,
            "range": "± 141903",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 81388815,
            "range": "± 3292195",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 810511447,
            "range": "± 74296725",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1278570730,
            "range": "± 48227151",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2995140491,
            "range": "± 30970572",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 194290311,
            "range": "± 2785313",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 334311617,
            "range": "± 12069736",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 62373783,
            "range": "± 45147285",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 10234246,
            "range": "± 315379717",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 6303547,
            "range": "± 36035970",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 4895251,
            "range": "± 158365259",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 23460583,
            "range": "± 791430",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 17290015,
            "range": "± 1430755",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 17768891,
            "range": "± 527718",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 16685812,
            "range": "± 950510",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 18040745,
            "range": "± 8050234",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 9694944,
            "range": "± 852874",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 14843716,
            "range": "± 39686277",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 8058993,
            "range": "± 705733",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 53938854,
            "range": "± 13302502",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2700053,
            "range": "± 357558",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 52469415,
            "range": "± 4661989",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 375291,
            "range": "± 14371",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1795615317666,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 141059065,
            "range": "± 23298066",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 411297730,
            "range": "± 17535113",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 7445987,
            "range": "± 958486",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 39918033,
            "range": "± 2374198",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 111739464,
            "range": "± 123795863",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 1065946756,
            "range": "± 448799035",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 8923105,
            "range": "± 11541180",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 32770341,
            "range": "± 25187291",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3101198,
            "range": "± 108484",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1580004,
            "range": "± 92225",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 214931,
            "range": "± 10213",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 479089,
            "range": "± 8207",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 288790,
            "range": "± 7118",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1436015,
            "range": "± 139156",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 95280,
            "range": "± 5160",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 30402,
            "range": "± 2983",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 343769,
            "range": "± 13389",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1608808,
            "range": "± 148201",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 154235,
            "range": "± 18793",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 104809,
            "range": "± 1454",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 71853383,
            "range": "± 1144119",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1668309,
            "range": "± 165668",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1090854,
            "range": "± 20935",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 138080,
            "range": "± 9757",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 72384582,
            "range": "± 15310161",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1675650,
            "range": "± 33847",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1052929,
            "range": "± 23166",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 54370,
            "range": "± 5787",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 10116756,
            "range": "± 206727",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 9381096,
            "range": "± 227494",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 4731326,
            "range": "± 158715",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7141593,
            "range": "± 1876931",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 493704,
            "range": "± 55393",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5088183,
            "range": "± 2238156",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 77391250,
            "range": "± 9628173",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 2741156,
            "range": "± 458640",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43087450,
            "range": "± 8277949",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1032371,
            "range": "± 116854",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 90664503,
            "range": "± 1711860",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 996191947,
            "range": "± 216801787",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1052153533,
            "range": "± 36200917",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2118758798,
            "range": "± 21028921",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 136638126,
            "range": "± 8822056",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 240784251,
            "range": "± 8130146",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 60645432,
            "range": "± 31878168",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5918003,
            "range": "± 2256227",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 7520790,
            "range": "± 17070007",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 4113120,
            "range": "± 1363252",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 18344606,
            "range": "± 1355178",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 14366574,
            "range": "± 1193285",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 15316338,
            "range": "± 1462448",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 14116786,
            "range": "± 1546211",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 15534955,
            "range": "± 6001616",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 7250967,
            "range": "± 211999",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 11796495,
            "range": "± 3784491",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 6146879,
            "range": "± 602840",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 62738359,
            "range": "± 6022383",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1881559,
            "range": "± 87664",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 63906464,
            "range": "± 5271048",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 305504,
            "range": "± 9634",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1795700532573,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 220727290,
            "range": "± 25940392",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 552438915,
            "range": "± 19836821",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10289128,
            "range": "± 1159865",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 60538191,
            "range": "± 5334897",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 107197401,
            "range": "± 2744416",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 937939626,
            "range": "± 22903532",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 10400569,
            "range": "± 3627250",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 29013834,
            "range": "± 4004552",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2621685,
            "range": "± 79763",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1340713,
            "range": "± 74837",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 173869,
            "range": "± 11789",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 394075,
            "range": "± 18887",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 262981,
            "range": "± 13983",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1232811,
            "range": "± 58376",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 83434,
            "range": "± 13097",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 16606,
            "range": "± 1289",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 303065,
            "range": "± 20617",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1381108,
            "range": "± 64075",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 131742,
            "range": "± 16721",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 81979,
            "range": "± 3362",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 66503678,
            "range": "± 21986982",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1438781,
            "range": "± 104180",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 973363,
            "range": "± 665610",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 140632,
            "range": "± 9055",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 67001432,
            "range": "± 991712",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1164289,
            "range": "± 42271",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 899467,
            "range": "± 28654",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 44031,
            "range": "± 4790",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 7699631,
            "range": "± 236635",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 6923689,
            "range": "± 125109",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 3726123,
            "range": "± 179949",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 8758487,
            "range": "± 2250940",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 398941,
            "range": "± 37261",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6913536,
            "range": "± 2317300",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 74367206,
            "range": "± 10227063",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 2055417,
            "range": "± 206917",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 42516366,
            "range": "± 6383513",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 922302,
            "range": "± 83955",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 81293714,
            "range": "± 1373934",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 795369192,
            "range": "± 110823272",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1316001056,
            "range": "± 43930715",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 3028938716,
            "range": "± 33338634",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 198417389,
            "range": "± 9884136",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 336240466,
            "range": "± 11190907",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 65474945,
            "range": "± 83094745",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 6302731,
            "range": "± 10790458",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 7026934,
            "range": "± 22122732",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 4265444,
            "range": "± 1127206",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 23727556,
            "range": "± 1428199",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 17480435,
            "range": "± 1912045",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 17702965,
            "range": "± 596129",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 16624192,
            "range": "± 1916200",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 16201313,
            "range": "± 3288586",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 9425468,
            "range": "± 369389",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 13366160,
            "range": "± 48709021",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 7987442,
            "range": "± 562907",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 55828907,
            "range": "± 2757614",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2790745,
            "range": "± 341508",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 58064504,
            "range": "± 3803830",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 388059,
            "range": "± 11764",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1795786599730,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 223330843,
            "range": "± 24803107",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 556018854,
            "range": "± 18494949",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10054043,
            "range": "± 1533590",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 63010475,
            "range": "± 5504780",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 106470532,
            "range": "± 2864260",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 952218045,
            "range": "± 29564415",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 9818847,
            "range": "± 3941548",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 32762535,
            "range": "± 4109672",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3111966,
            "range": "± 90128",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1540312,
            "range": "± 103903",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 211505,
            "range": "± 13666",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 487444,
            "range": "± 13005",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 275496,
            "range": "± 9860",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1404003,
            "range": "± 151886",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 92167,
            "range": "± 6365",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 28701,
            "range": "± 1756",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 333833,
            "range": "± 69571",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1624375,
            "range": "± 126208",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 147768,
            "range": "± 13290",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 103485,
            "range": "± 2771",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 71667426,
            "range": "± 1221951",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1718233,
            "range": "± 89439",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1076640,
            "range": "± 50550",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 154963,
            "range": "± 7978",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 72869629,
            "range": "± 1162136",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1757875,
            "range": "± 43075",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1079164,
            "range": "± 37426",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 56345,
            "range": "± 5683",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 10448505,
            "range": "± 219542",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 9481066,
            "range": "± 158378",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 4693084,
            "range": "± 192535",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7263326,
            "range": "± 2669483",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 579901,
            "range": "± 51531",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 6053726,
            "range": "± 2470696",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 75732158,
            "range": "± 10088982",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 2516249,
            "range": "± 327367",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43190855,
            "range": "± 7534003",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1018270,
            "range": "± 138109",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 89633996,
            "range": "± 1723093",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 875051846,
            "range": "± 212215078",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1107571286,
            "range": "± 34868663",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2645651477,
            "range": "± 27109713",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 171542261,
            "range": "± 7021292",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 291838204,
            "range": "± 2939899",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 61637054,
            "range": "± 66319771",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 7715899,
            "range": "± 3959112",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 9763617,
            "range": "± 36107824",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3766948,
            "range": "± 690532",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 21029347,
            "range": "± 1262368",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 15120631,
            "range": "± 1161271",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 15543921,
            "range": "± 722677",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 14274744,
            "range": "± 644120",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 13854998,
            "range": "± 3538206",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 8288479,
            "range": "± 393890",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 12176379,
            "range": "± 1665237",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 7036152,
            "range": "± 337336",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 51993299,
            "range": "± 7308334",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2615173,
            "range": "± 254719",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 52211180,
            "range": "± 5552892",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 318080,
            "range": "± 14305",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1795870501336,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 75778247,
            "range": "± 3939906",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 330412343,
            "range": "± 33196153",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 5363279,
            "range": "± 603382",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 28155104,
            "range": "± 1914501",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 52236681,
            "range": "± 7648042",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 625785974,
            "range": "± 39737329",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 5096317,
            "range": "± 2098643",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 21039533,
            "range": "± 8798746",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3018197,
            "range": "± 82276",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1522485,
            "range": "± 94916",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 203269,
            "range": "± 20036",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 457241,
            "range": "± 12103",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 282208,
            "range": "± 4861",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1397390,
            "range": "± 103750",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 94222,
            "range": "± 5001",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 27962,
            "range": "± 1647",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 344113,
            "range": "± 35748",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1659649,
            "range": "± 96113",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 145519,
            "range": "± 32126",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 104000,
            "range": "± 2649",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 73792933,
            "range": "± 814296",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1670947,
            "range": "± 160130",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1087328,
            "range": "± 45690",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 142650,
            "range": "± 15917",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 75000568,
            "range": "± 1618453",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1738252,
            "range": "± 24507",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1079674,
            "range": "± 42554",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 53518,
            "range": "± 8384",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 10039206,
            "range": "± 310200",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 9361243,
            "range": "± 160131",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 4559198,
            "range": "± 335113",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 8347431,
            "range": "± 1942495",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 472978,
            "range": "± 79114",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 5906756,
            "range": "± 2032056",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 75836219,
            "range": "± 12139393",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 2846528,
            "range": "± 394157",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43192818,
            "range": "± 3414955",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 950796,
            "range": "± 109493",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 90299948,
            "range": "± 1587945",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 838204439,
            "range": "± 139550701",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1043887063,
            "range": "± 63700739",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2178794562,
            "range": "± 25565318",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 142609516,
            "range": "± 5709671",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 244722381,
            "range": "± 2291782",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 52216358,
            "range": "± 41361352",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 3988205,
            "range": "± 989349",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 7581332,
            "range": "± 1697968",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 2337009,
            "range": "± 278364",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 18242645,
            "range": "± 1363682",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 14655268,
            "range": "± 1469304",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 15961827,
            "range": "± 2537475",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 14203509,
            "range": "± 977548",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 15201293,
            "range": "± 12183964",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 7461134,
            "range": "± 742299",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 12045532,
            "range": "± 2231742",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 6308213,
            "range": "± 524670",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 63764222,
            "range": "± 2918287",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1872196,
            "range": "± 96513",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 64639653,
            "range": "± 10924474",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 303221,
            "range": "± 24960",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1795957470344,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 78467838,
            "range": "± 3183560",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 346856182,
            "range": "± 23521754",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 5435039,
            "range": "± 662063",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 29011522,
            "range": "± 5198446",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 53995960,
            "range": "± 8668388",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 649122599,
            "range": "± 26566764",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 5659129,
            "range": "± 4820309",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 25635657,
            "range": "± 3918995",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 2236846,
            "range": "± 46529",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1741738,
            "range": "± 132426",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 229712,
            "range": "± 19519",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 499415,
            "range": "± 36378",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 503628,
            "range": "± 14406",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 2235709,
            "range": "± 195184",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 155064,
            "range": "± 11953",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 38434,
            "range": "± 3168",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 545003,
            "range": "± 98575",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1955608,
            "range": "± 108523",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 178374,
            "range": "± 15932",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 98054,
            "range": "± 5512",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 95246653,
            "range": "± 5201184",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 2246869,
            "range": "± 347616",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1820097,
            "range": "± 557667",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 155963,
            "range": "± 17833",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 96361562,
            "range": "± 2935320",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 2084624,
            "range": "± 235149",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1780315,
            "range": "± 970714",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 61291,
            "range": "± 8786",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 10142752,
            "range": "± 331899",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 8856666,
            "range": "± 206606",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 4073069,
            "range": "± 178260",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 8972213,
            "range": "± 2299358",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 599993,
            "range": "± 89507",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 7531955,
            "range": "± 3391650",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 84186948,
            "range": "± 11393518",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 2815056,
            "range": "± 524691",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 43406449,
            "range": "± 1433466",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1116413,
            "range": "± 183104",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 113427967,
            "range": "± 4447213",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 947721623,
            "range": "± 167156248",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1295845520,
            "range": "± 53513692",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 3055007590,
            "range": "± 41650592",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 200770246,
            "range": "± 12380557",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 341945720,
            "range": "± 12193769",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 63951413,
            "range": "± 45341171",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5853683,
            "range": "± 2239036",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 9018171,
            "range": "± 4572732",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 3561079,
            "range": "± 575028",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 23733258,
            "range": "± 1558391",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 17601082,
            "range": "± 1554471",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 18169818,
            "range": "± 1320580",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 17477777,
            "range": "± 1499965",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 17472832,
            "range": "± 3296787",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 9836427,
            "range": "± 1084377",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 14410535,
            "range": "± 24277204",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 8416418,
            "range": "± 896744",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 55224853,
            "range": "± 7117943",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 2683611,
            "range": "± 242144",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 58855380,
            "range": "± 3387395",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 397973,
            "range": "± 13073",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Mengelkoch",
            "username": "marcomq",
            "email": "62469331+marcomq@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cd177bcacd192a566dbff5089909871b509d272a",
          "message": "Merge pull request #107 from marcomq/dev\n\nImprove performance, add mcp inter connection",
          "timestamp": "2026-09-06T12:15:00Z",
          "url": "https://github.com/babeloff/mq-bridge/commit/cd177bcacd192a566dbff5089909871b509d272a"
        },
        "date": 1796050951593,
        "tool": "cargo",
        "benches": [
          {
            "name": "performance/mongodb_single_write",
            "value": 134497541,
            "range": "± 15819306",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_single_read",
            "value": 596219496,
            "range": "± 25781948",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_write",
            "value": 10862112,
            "range": "± 807279",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mongodb_batch_read",
            "value": 54465868,
            "range": "± 3843995",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_write",
            "value": 89302982,
            "range": "± 12969596",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_single_read",
            "value": 1024856940,
            "range": "± 18223589",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_write",
            "value": 10450121,
            "range": "± 9446098",
            "unit": "ns/iter"
          },
          {
            "name": "performance/postgres_batch_read",
            "value": 32466292,
            "range": "± 2844168",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_write",
            "value": 3023211,
            "range": "± 138970",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_single_read",
            "value": 1531853,
            "range": "± 58418",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_write",
            "value": 205764,
            "range": "± 8828",
            "unit": "ns/iter"
          },
          {
            "name": "performance/zeromq_batch_read",
            "value": 453191,
            "range": "± 16922",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_write",
            "value": 289784,
            "range": "± 4578",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_single_read",
            "value": 1423733,
            "range": "± 148214",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_write",
            "value": 96621,
            "range": "± 4930",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_batch_read",
            "value": 28418,
            "range": "± 1522",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_write",
            "value": 344970,
            "range": "± 10745",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_single_read",
            "value": 1743188,
            "range": "± 77068",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_write",
            "value": 144708,
            "range": "± 11777",
            "unit": "ns/iter"
          },
          {
            "name": "performance/memory_subscriber_batch_read",
            "value": 104012,
            "range": "± 2134",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_write",
            "value": 71784074,
            "range": "± 2862234",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_single_read",
            "value": 1641032,
            "range": "± 97823",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_write",
            "value": 1043152,
            "range": "± 35330",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_delete_batch_read",
            "value": 137134,
            "range": "± 10760",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_write",
            "value": 71485190,
            "range": "± 779742",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_single_read",
            "value": 1745992,
            "range": "± 36024",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_write",
            "value": 1053464,
            "range": "± 46948",
            "unit": "ns/iter"
          },
          {
            "name": "performance/file_batch_read",
            "value": 47621,
            "range": "± 7834",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_batch",
            "value": 10009394,
            "range": "± 246077",
            "unit": "ns/iter"
          },
          {
            "name": "performance/http_single",
            "value": 9314411,
            "range": "± 141427",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_write",
            "value": 4488119,
            "range": "± 283781",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_single_read",
            "value": 7331507,
            "range": "± 3311059",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_write",
            "value": 470550,
            "range": "± 25153",
            "unit": "ns/iter"
          },
          {
            "name": "performance/websocket_batch_read",
            "value": 7168412,
            "range": "± 2753492",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_write",
            "value": 74603259,
            "range": "± 11031500",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_single_read",
            "value": 2657742,
            "range": "± 324886",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_write",
            "value": 42967748,
            "range": "± 2469671",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_batch_read",
            "value": 1012526,
            "range": "± 307622",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_batch",
            "value": 88820843,
            "range": "± 1143725",
            "unit": "ns/iter"
          },
          {
            "name": "performance/grpc_server_single",
            "value": 1019683983,
            "range": "± 205999984",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_write",
            "value": 1076976895,
            "range": "± 29606408",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_single_read",
            "value": 2152930979,
            "range": "± 33550279",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_write",
            "value": 140392460,
            "range": "± 4118786",
            "unit": "ns/iter"
          },
          {
            "name": "performance/aws_batch_read",
            "value": 241852996,
            "range": "± 3871678",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_write",
            "value": 61485577,
            "range": "± 107283775",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_single_read",
            "value": 5766303,
            "range": "± 317137635",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_write",
            "value": 4815168,
            "range": "± 15644652",
            "unit": "ns/iter"
          },
          {
            "name": "performance/kafka_batch_read",
            "value": 2756430,
            "range": "± 129132445",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_write",
            "value": 18766651,
            "range": "± 1166027",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_single_read",
            "value": 14515741,
            "range": "± 1810639",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_write",
            "value": 16068629,
            "range": "± 3163022",
            "unit": "ns/iter"
          },
          {
            "name": "performance/amqp_batch_read",
            "value": 14049660,
            "range": "± 874307",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_write",
            "value": 13588822,
            "range": "± 10911607",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_single_read",
            "value": 7391564,
            "range": "± 414195",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_write",
            "value": 12549268,
            "range": "± 1891466",
            "unit": "ns/iter"
          },
          {
            "name": "performance/nats_batch_read",
            "value": 6360734,
            "range": "± 390484",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_write",
            "value": 62354318,
            "range": "± 8769455",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_single_read",
            "value": 1956869,
            "range": "± 84768",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_write",
            "value": 65046169,
            "range": "± 12979859",
            "unit": "ns/iter"
          },
          {
            "name": "performance/mqtt_batch_read",
            "value": 323597,
            "range": "± 8362",
            "unit": "ns/iter"
          }
        ]
      }
    ]
  }
}