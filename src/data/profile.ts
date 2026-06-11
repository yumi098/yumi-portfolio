import type { Experience, Education, Skill } from '../lib/types'

// ============================================================
// 个人资料配置 - 替换为你的真实信息
// ============================================================

export const profile = {
  name: '你的名字',
  nameEn: 'YourName',
  title: '机器人视觉算法工程师',
  tagline: '专注于 3D 视觉、SLAM 与多传感器融合，让机器看懂世界',
  avatar: '/images/avatar.jpg',
  location: '北京 · 中国',
  email: 'you@email.com',
  github: 'https://github.com/yourname',
  linkedin: 'https://linkedin.com/in/yourname',
  zhihu: 'https://zhihu.com/people/yourname',
  resume: '/resume.pdf',
  bio: `硕士毕业于 XXX 大学计算机/控制/机械专业（视情况修改），具备 2 年机器人视觉算法
工程经验。熟悉 SLAM、3D 目标检测、多传感器标定与融合等核心模块，主导过 XXX 项目的
算法选型与落地。熟练使用 C++/Python，熟悉 PyTorch、ROS、CUDA 编程。`,
}

export const experiences: Experience[] = [
  {
    id: 'exp-1',
    company: '某机器人公司',
    role: '视觉算法工程师',
    duration: '2023.07 - 至今',
    location: '北京',
    description: [
      '负责移动机器人定位与感知模块的算法研发与工程化',
      '主导 VI-SLAM 系统的移植与优化，定位精度提升 30%',
      '负责多传感器（LiDAR + Camera + IMU + Wheel Odom）标定与融合方案',
      '指导 1 名实习生完成 3D 目标检测模块开发',
    ],
    techStack: ['C++', 'Python', 'ROS', 'PCL', 'OpenCV', 'CUDA'],
  },
  {
    id: 'exp-2',
    company: '某自动驾驶公司',
    role: '感知算法实习生',
    duration: '2022.03 - 2023.06',
    location: '上海',
    description: [
      '参与 3D 目标检测模型训练与优化',
      '实现数据增强 pipeline，模型 mAP 提升 5%',
      '参与 TensorRT 部署，推理速度提升 2.3x',
    ],
    techStack: ['Python', 'PyTorch', 'TensorRT', 'CUDA'],
  },
]

export const education: Education[] = [
  {
    school: 'XXX 大学',
    degree: '硕士',
    major: '控制科学与工程',
    duration: '2020.09 - 2023.06',
    description: '研究方向：视觉 SLAM。GPA：3.8/4.0',
  },
  {
    school: 'XXX 大学',
    degree: '学士',
    major: '自动化',
    duration: '2016.09 - 2020.06',
  },
]

export const skills: Skill[] = [
  {
    category: '编程语言',
    items: [
      { name: 'C++', level: 5 },
      { name: 'Python', level: 5 },
      { name: 'CUDA', level: 3 },
      { name: 'MATLAB', level: 3 },
    ],
  },
  {
    category: 'SLAM / 定位',
    items: [
      { name: 'ORB-SLAM 系列', level: 5 },
      { name: 'VINS-Fusion', level: 4 },
      { name: 'LOAM / LIO-SAM', level: 4 },
      { name: 'GTSAM / G2O', level: 4 },
    ],
  },
  {
    category: '感知 / 检测',
    items: [
      { name: 'OpenCV', level: 5 },
      { name: 'PCL', level: 4 },
      { name: 'PyTorch', level: 4 },
      { name: 'MMDetection3D', level: 4 },
    ],
  },
  {
    category: '机器人框架',
    items: [
      { name: 'ROS / ROS2', level: 5 },
      { name: 'MoveIt', level: 3 },
      { name: 'Gazebo', level: 4 },
    ],
  },
  {
    category: '工具与平台',
    items: [
      { name: 'Docker', level: 4 },
      { name: 'Git', level: 5 },
      { name: 'Linux', level: 5 },
      { name: 'Jetson / 嵌入式', level: 4 },
    ],
  },
]
