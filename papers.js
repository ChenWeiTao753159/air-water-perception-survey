const papers = [
  {
    "id": "yuan",
    "title": "Synergistic Multifrequency ISAC for Joint Aerial and Maritime Target Tracking",
    "author": "Yuan 等",
    "venue": "IEEE IoT Journal",
    "year": 2026,
    "topic": "联合感知",
    "modalities": [
      "Radar",
      "ISAC"
    ],
    "experiment": "室外实测",
    "roles": "无人机与船舶均为目标",
    "evidence": "分目标展示 · 同场同步未证实",
    "source": "全文第 IV 节",
    "summary": "3.5 GHz 分别展示 UAV 与船舶，26 GHz 展示 UAV。两类目标均为实测对象。",
    "note": "图 8–10 为 3.5 GHz UAV，图 11–13 为 3.5 GHz 船舶，图 14 起为 26 GHz UAV。正文说明未展示 26 GHz 的船舶结果，未给出同步双目标航迹或跨频融合航迹。",
    "url": "https://doi.org/10.1109/JIOT.2025.3622585"
  },
  {
    "id": "mazurek",
    "title": "Experimental Seaborne Passive Radar",
    "author": "Mazurek 等",
    "venue": "Sensors",
    "year": 2021,
    "topic": "联合感知",
    "modalities": [
      "Radar"
    ],
    "experiment": "海上实测",
    "roles": "有人机与渔船同场",
    "evidence": "同场出现 · 仅飞机检出",
    "source": "全文",
    "summary": "第 4.1 节记录飞机和渔船同处一个观测场景。",
    "note": "渔船双基地 Doppler 接近杂波，回波未能分离。空中目标为有人机。",
    "url": "https://www.mdpi.com/1424-8220/21/6/2171"
  },
  {
    "id": "nosa",
    "title": "面向跨模态目标感知的选择性注意力方法",
    "author": "吴光宇等",
    "venue": "中国科学：信息科学",
    "year": 2025,
    "topic": "船舶感知",
    "modalities": [
      "Radar",
      "RGB",
      "红外"
    ],
    "experiment": "内河实测",
    "roles": "无人机观测七类船舶",
    "evidence": "水面目标",
    "source": "全文",
    "summary": "NOSANet 基于脉冲雷达、RGB 与近红外进行数据和特征两级筛选。",
    "note": "超过 13,000 帧同步实采数据。论文报告通信时延降低超过 42.4%。",
    "url": "https://scis.scichina.com/cn/2025/SSI-2025-0107.pdf"
  },
  {
    "id": "whut",
    "title": "Surface Vessels Detection and Tracking Method and Datasets with Multi-Source Data Fusion",
    "author": "WHUT-MSFVessel",
    "venue": "Sensors",
    "year": 2025,
    "topic": "船舶感知",
    "modalities": [
      "Radar",
      "RGB",
      "AIS"
    ],
    "experiment": "内河实测",
    "roles": "船舶为目标",
    "evidence": "水面目标",
    "source": "全文",
    "summary": "长江航道同步采集航海雷达、可见光和 AIS，用于检测、跟踪与身份关联。",
    "note": "22 段场景，提供航迹 ID 标注。可对照 Radar + RemoteID 的身份绑定机制。",
    "url": "https://www.mdpi.com/1424-8220/25/7/2179"
  },
  {
    "id": "usvtrack",
    "title": "USVTrack: USV-Based 4D Radar-Camera Tracking Dataset",
    "author": "Yao 等",
    "venue": "USVTrack",
    "year": 2025,
    "topic": "船舶感知",
    "modalities": [
      "Radar",
      "RGB"
    ],
    "experiment": "内河实测",
    "roles": "无人船观测其他船只",
    "evidence": "水面目标",
    "source": "全文",
    "summary": "内河 4D Radar 与相机数据，Radar-Camera Matching 利用运动线索辅助视觉关联。",
    "note": "可对照 HOTA、IDF1 和 ID Switch，关注遮挡后的航迹连续性。",
    "url": "https://arxiv.org/html/2506.18737v1"
  },
  {
    "id": "amgt",
    "title": "Multi-Modal Graph Neural Network-Inspired Vessel Identification and Tracking",
    "author": "Zhao 等",
    "venue": "arXiv 预印本",
    "year": 2026,
    "topic": "船舶感知",
    "modalities": [
      "RGB",
      "红外",
      "AIS"
    ],
    "experiment": "实测数据评估",
    "roles": "无人机观测船舶",
    "evidence": "水面目标",
    "source": "全文",
    "summary": "机载可见光和红外结合船舶 AIS 与飞机自运动信息，对船舶航迹进行身份关联。",
    "note": "重点是姿态和运动补偿、稀疏 AIS 对齐及跨源轨迹匹配。",
    "url": "https://arxiv.org/abs/2610.13220"
  },
  {
    "id": "wu",
    "title": "A Vehicle-Mounted Radar-Vision System for Precisely Positioning Clustering UAVs",
    "author": "吴光宇等",
    "venue": "IEEE JSAC",
    "year": 2024,
    "topic": "无人机感知",
    "modalities": [
      "Radar",
      "RGB"
    ],
    "experiment": "室外实测",
    "roles": "多架无人机为目标",
    "evidence": "空中目标",
    "source": "全文",
    "summary": "车载雷达与视觉融合，实现动态视角下的多无人机定位。",
    "note": "与 NOSANet 对照可比较两类目标的观测几何和融合方式。",
    "url": "https://doi.org/10.1109/JSAC.2024.3414610"
  },
  {
    "id": "a2a",
    "title": "A2A-UAV: A Multimodal Air-to-Air Dataset for UAV Detection and Identification",
    "author": "Liang 等",
    "venue": "arXiv 预印本",
    "year": 2026,
    "topic": "无人机感知",
    "modalities": [
      "Radar",
      "RGB",
      "红外",
      "RF"
    ],
    "experiment": "室外实测",
    "roles": "无人机观测其他无人机",
    "evidence": "空中目标",
    "source": "全文",
    "summary": "同步采集 RGB、热红外、全景图像、RF 时频图和毫米波雷达点云。",
    "note": "15 架目标无人机，覆盖 13 个商用型号。RF 时频图与解码的 RemoteID 报文含义不同。",
    "url": "https://arxiv.org/abs/2611.21311"
  },
  {
    "id": "sea",
    "title": "SeaCrossTrack: A Framework for Cooperative UAV–USV 3D Object Detection and Tracking",
    "author": "SeaCrossTrack",
    "venue": "JMSE",
    "year": 2026,
    "topic": "船舶感知",
    "modalities": [
      "LiDAR"
    ],
    "experiment": "仿真",
    "roles": "UAV / USV 观测第三方船舶",
    "evidence": "跨平台观测船舶",
    "source": "全文",
    "summary": "将空中与水面平台的观测转入同一世界坐标系，按质量融合并维护共享航迹。",
    "note": "仿真数据含 RGB 与 LiDAR，论文跟踪实验使用双平台 LiDAR 点云。",
    "url": "https://www.mdpi.com/2077-1312/14/21/2097"
  },
  {
    "id": "kalman",
    "title": "Delayed Kalman Filter for Vision-Based Autonomous Flight in Ocean Environments",
    "author": "Gamagedara 等",
    "venue": "Control Engineering Practice",
    "year": 2024,
    "topic": "移动船舶配送",
    "modalities": [
      "RGB",
      "RTK-GPS"
    ],
    "experiment": "海上实测",
    "roles": "无人机相对移动甲板定位",
    "evidence": "甲板相对导航",
    "source": "摘要",
    "summary": "处理视觉测量延迟，分别进行了 RTK-GPS 和视觉自主起降试验。",
    "note": "适合参考相对导航中测量时刻与滤波更新时间的处理。",
    "url": "https://doi.org/10.1016/j.conengprac.2023.105791"
  },
  {
    "id": "qian",
    "title": "Guidance and Control Law Design for a Slung Payload in Autonomous Landing",
    "author": "Qian 等",
    "venue": "IEEE/ASME TMECH",
    "year": 2020,
    "topic": "移动船舶配送",
    "modalities": [],
    "experiment": "飞行试验与仿真",
    "roles": "无人机与吊载",
    "evidence": "陆地吊载投递",
    "source": "全文",
    "summary": "将无人机和吊载作为耦合系统，结合抑摆与末端制导。",
    "note": "验证包裹软着陆，飞行试验目标为地面。",
    "url": "https://flight.utias.utoronto.ca/wp-content/uploads/2023/06/TMech2020sg.pdf"
  },
  {
    "id": "dlr",
    "title": "Maritime Operation of an Unmanned Rotorcraft with Tethered Ship Deck Landing System",
    "author": "Schuchardt 等",
    "venue": "CEAS Aeronautical Journal",
    "year": 2020,
    "topic": "移动船舶配送",
    "modalities": [
      "GNSS"
    ],
    "experiment": "实船靠泊演示",
    "roles": "无人机相对甲板定位",
    "evidence": "系缆着舰",
    "source": "全文",
    "summary": "相对悬停后放下电磁装置建立系缆，引导无人机着舰。",
    "note": "实船验证时船舶靠泊，可参考绞盘与相对定位的集成。",
    "url": "https://elib.dlr.de/140951/1/Schuchardt2020_Article_MaritimeOperationOfAnUnmannedR.pdf"
  },
  {
    "id": "yang",
    "title": "The Drone Scheduling Problem in Shore-to-Ship Delivery",
    "author": "Yang 等",
    "venue": "Transportation Research Part B",
    "year": 2025,
    "topic": "移动船舶配送",
    "modalities": [],
    "experiment": "数值实验",
    "roles": "航行船舶与配送无人机",
    "evidence": "岸到船调度",
    "source": "摘要",
    "summary": "以混合整数规划描述多架次岸到船配送，使用分支定价割求解。",
    "note": "实验评估求解质量与效率，适合参考配送时间窗与续航约束。",
    "url": "https://doi.org/10.1016/j.trb.2024.103117"
  },
  {
    "id": "rimon",
    "title": "基于残差强化学习的无人机具身抗干扰导航中间件",
    "author": "吴光宇等",
    "venue": "电子学报",
    "year": 2026,
    "topic": "移动船舶配送",
    "modalities": [
      "RF"
    ],
    "experiment": "实验细节待核实",
    "roles": "无人机导航",
    "evidence": "链路与导航",
    "source": "期刊条目",
    "summary": "相关的公开期刊条目，研究方向为无人机链路可靠性与导航。",
    "note": "待核对论文实验与会场展示指标的对应关系。",
    "url": "https://dzxua.publish.founderss.cn/cn/article/doi/10.12263/DZXB.20260279"
  },
  {
    "id": "water",
    "title": "WaterScenes: A Multi-Task 4D Radar-Camera Fusion Dataset and Benchmarks",
    "author": "Yao 等",
    "venue": "IEEE TITS",
    "year": 2024,
    "topic": "船舶感知",
    "modalities": [
      "Radar",
      "RGB"
    ],
    "experiment": "实测数据评估",
    "roles": "船载观测水面目标",
    "evidence": "水面目标",
    "source": "全文",
    "summary": "4D Radar 与相机同步采集，提供检测、分割和可航区域等任务基准。",
    "note": "对比单模态和融合，覆盖低照度与不良天气。",
    "url": "https://arxiv.org/abs/2307.06505"
  },
  {
    "id": "polaris",
    "title": "PoLaRIS Dataset: A Maritime Object Detection and Tracking Dataset in Pohang Canal",
    "author": "Choi 等",
    "venue": "arXiv",
    "year": 2024,
    "topic": "船舶感知",
    "modalities": [
      "Radar",
      "RGB",
      "红外",
      "LiDAR"
    ],
    "experiment": "实测数据评估",
    "roles": "船舶与浮标",
    "evidence": "水面目标",
    "source": "全文",
    "summary": "为 Pohang Canal 序列提供 RGB、热红外、LiDAR 与航海 Radar 的检测和跟踪标注。",
    "note": "包含小至约 10 × 10 像素的标注目标。",
    "url": "https://arxiv.org/abs/2412.06192"
  },
  {
    "id": "seepersea",
    "title": "SeePerSea: Multi-modal Perception Dataset of In-water Objects for Autonomous Surface Vehicles",
    "author": "Jeong 等",
    "venue": "arXiv",
    "year": 2024,
    "topic": "船舶感知",
    "modalities": [
      "RGB",
      "LiDAR"
    ],
    "experiment": "实测数据评估",
    "roles": "船舶、浮标等水面障碍",
    "evidence": "水面目标",
    "source": "全文",
    "summary": "船载 RGB 与 LiDAR 数据，覆盖不同水域及光照条件。",
    "note": "可参考图像、点云及融合检测基准。",
    "url": "https://arxiv.org/abs/2404.18411"
  },
  {
    "id": "visionais",
    "title": "A Scene-Adaptive Trajectory Association Method for UAV Vision–AIS Applications in Airborne Maritime Perception",
    "author": "Vision–AIS 轨迹关联",
    "venue": "Sensors",
    "year": 2026,
    "topic": "船舶感知",
    "modalities": [
      "RGB",
      "AIS"
    ],
    "experiment": "实测数据评估",
    "roles": "无人机观测船舶",
    "evidence": "水面目标",
    "source": "全文",
    "summary": "针对稀疏 AIS 与机载视觉航迹进行跨源关联，在天津港及相邻水域采集数据。",
    "note": "可对照空间偏差、AIS 延迟和相似航向下的 IDF1 与误绑。",
    "url": "https://www.mdpi.com/1424-8220/26/21/6790"
  },
  {
    "id": "prioritized",
    "title": "Prioritized Real-Time UAV-Based Vessel Detection for Efficient Maritime Search",
    "author": "Saad Saoud 等",
    "venue": "Journal of Field Robotics",
    "year": 2026,
    "topic": "船舶感知",
    "modalities": [
      "Radar",
      "LiDAR",
      "RGB"
    ],
    "experiment": "飞行试验与仿真",
    "roles": "无人机搜索船舶",
    "evidence": "水面目标",
    "source": "全文",
    "summary": "利用 Radar 与 LiDAR 反馈引导相机视向，开展真实和仿真验证。",
    "note": "适合参考传感器如何引导下一次观测。",
    "url": "https://onlinelibrary.wiley.com/doi/10.1002/rob.70048"
  },
  {
    "id": "tbd",
    "title": "A Scalable Hybrid Track-Before-Detect Tracking System: Application to Coastal Maritime Radar Surveillance",
    "author": "海岸 Radar 航迹处理",
    "venue": "arXiv",
    "year": 2025,
    "topic": "船舶感知",
    "modalities": [
      "Radar"
    ],
    "experiment": "海上实测",
    "roles": "海岸场景水面船舶",
    "evidence": "水面目标",
    "source": "全文",
    "summary": "结合 PMBM 与 Track-Before-Detect，处理不同信噪比的目标。",
    "note": "X 波段实测。GNSS / AIS 作参考，可用作单 Radar 跟踪对照。",
    "url": "https://arxiv.org/abs/2508.16169"
  },
  {
    "id": "syncrf",
    "title": "A Time-Synchronized Multi-Sensor Drone Dataset Acquired from Multiple Radars and RF Receiver",
    "author": "同步 Radar–RF 数据",
    "venue": "Scientific Data",
    "year": 2026,
    "topic": "无人机感知",
    "modalities": [
      "Radar",
      "RF"
    ],
    "experiment": "实测数据评估",
    "roles": "无人机为目标",
    "evidence": "空中目标",
    "source": "全文",
    "summary": "同步记录 FMCW Radar、CW Radar 和 RF 接收信号。",
    "note": "可用于跨传感器检测与分类验证，RF 信号需结合数据说明解释。",
    "url": "https://doi.org/10.1038/s41597-026-06802-6"
  },
  {
    "id": "aerpaw",
    "title": "AERPAW Dataset 28: Multi-Modal RF Sensor and Radar Dataset for UAV Tracking",
    "author": "AERPAW",
    "venue": "数据集项目页",
    "year": 2025,
    "topic": "无人机感知",
    "modalities": [
      "Radar",
      "RF"
    ],
    "experiment": "室外实测",
    "roles": "无人机为目标",
    "evidence": "空中目标",
    "source": "数据集说明",
    "summary": "提供供 UAV 跟踪研究使用的多模态 RF 与雷达采集数据。",
    "note": "可参考采集设计及原始文件格式。",
    "url": "https://aerpaw.org/dataset/multi-modal-rf-sensor-and-radar-dataset-for-uav-tracking/"
  },
  {
    "id": "cpdekf",
    "title": "Cooperative-Platform Relative Navigation and Predictive-Terminal Guidance for Shipboard UAV Landing",
    "author": "Abdelkhalek、Bayezit",
    "venue": "IEEE TCST",
    "year": 2026,
    "topic": "移动船舶配送",
    "modalities": [
      "IMU",
      "UWB",
      "高度计"
    ],
    "experiment": "仿真",
    "roles": "无人机与协作船舶相对状态",
    "evidence": "甲板相对导航",
    "source": "摘要",
    "summary": "双平台 EKF 融合船载与机载 IMU、UWB 测距和高度计，处理延迟与丢包。",
    "note": "仿真分析了相对速度估计、时延和 UWB 几何的影响。",
    "url": "https://doi.org/10.1109/TCST.2026.3738857"
  },
  {
    "id": "waves",
    "title": "State Estimation of Marine Vessels Affected by Waves by Unmanned Aerial Vehicles",
    "author": "Novák 等",
    "venue": "Ocean Engineering",
    "year": 2025,
    "topic": "移动船舶配送",
    "modalities": [
      "RGB",
      "UV"
    ],
    "experiment": "实测与仿真",
    "roles": "无人机估计受浪船舶状态",
    "evidence": "船体状态估计",
    "source": "全文",
    "summary": "机载 AprilTag 视觉和 UVDAR 观测，估计受波浪影响的移动 USV 六自由度状态。",
    "note": "可参考 6-DoF 波浪运动与预测模型。",
    "url": "https://arxiv.org/abs/2410.05186"
  },
  {
    "id": "routing",
    "title": "Routing and Scheduling Problem for Mothership and Drones in Shore-to-Ship Delivery",
    "author": "Wang 等",
    "venue": "Transportation Research Part E",
    "year": 2026,
    "topic": "移动船舶配送",
    "modalities": [],
    "experiment": "数值实验",
    "roles": "母船、配送无人机与目标船",
    "evidence": "岸到船调度",
    "source": "摘要",
    "summary": "联合母船航线与无人机调度，研究岸到船配送。",
    "note": "适合对照固定岸站与移动母船的物流规划。",
    "url": "https://doi.org/10.1016/j.tre.2026.104730"
  },
  {
    "id": "ibvs",
    "title": "Autonomous Ship Deck Landing of a Quadrotor UAV Using Feed-Forward Image-Based Visual Servoing",
    "author": "甲板视觉伺服",
    "venue": "Aerospace Science and Technology",
    "year": 2022,
    "topic": "移动船舶配送",
    "modalities": [
      "RGB"
    ],
    "experiment": "实验验证",
    "roles": "无人机相对移动甲板",
    "evidence": "甲板相对导航",
    "source": "摘要",
    "summary": "将移动甲板运动前馈引入基于图像的视觉伺服。",
    "note": "可对照相对位姿估计和直接在图像空间闭环的方案。",
    "url": "https://pure.kaist.ac.kr/en/publications/autonomous-ship-deck-landing-of-a-quadrotor-uav-using-feed-forwar/"
  },
  {
    "id": "seadrones",
    "title": "SeaDronesSee: A Maritime Benchmark for Detecting Humans in Open Water",
    "author": "Varga 等",
    "venue": "WACV",
    "year": 2022,
    "topic": "船舶感知",
    "modalities": [
      "RGB"
    ],
    "experiment": "室外实测",
    "roles": "水中人员及相关水面对象",
    "evidence": "水面视觉基准",
    "source": "全文",
    "summary": "无人机视角的水面 RGB 基准，重点为开放水域的人体检测。",
    "note": "用于理解高度、视角和像素尺寸对水面视觉的影响。",
    "url": "https://openaccess.thecvf.com/content/WACV2022/html/Varga_SeaDronesSee_A_Maritime_Benchmark_for_Detecting_Humans_in_Open_Water_WACV_2022_paper.html"
  },
  {
    "id": "dickerson",
    "title": "Fusion of Cellular ISAC and Passive RF Sensing for UAV Detection and Tracking",
    "author": "Dickerson 等",
    "venue": "IEEE Asilomar",
    "year": 2025,
    "topic": "无人机感知",
    "modalities": [
      "Radar",
      "RF",
      "ISAC"
    ],
    "experiment": "室外实测",
    "roles": "无人机为目标",
    "evidence": "空中目标",
    "source": "预印本全文",
    "summary": "用 CV Kalman Filter 融合异步的二维被动 RF 估计和三维 Radar 观测。",
    "note": "AERPAW 外场实验比较了各模态与融合后的定位精度和跟踪覆盖。被动 RF 观测与解码 RemoteID 属于不同输入。",
    "url": "https://arxiv.org/abs/2512.14608"
  }
];
