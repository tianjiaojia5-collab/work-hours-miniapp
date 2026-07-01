const projects = [
  {
    id: 1,
    name: '变电站巡视系统',
    status: '开发中',
    statusKey: 'dev',
    tab: 'dev',
    start: '2022-08-12',
    end: '2022-10-12',
    progress: 36,
    description: '变电站巡视系统是为了满足变电站巡视智能化的需求进行开发',
    totalMembers: 12,
    workSummary: {
      reportedHours: 84,
      missingDays: 4
    }
  },
  {
    id: 2,
    name: '变电站智辅系统',
    status: '开发中',
    statusKey: 'dev',
    tab: 'dev',
    start: '2022-07-01',
    end: '2022-09-01',
    progress: 9,
    description: '变电站智辅系统用于辅助站内设备运行、巡检和异常处理。',
    totalMembers: 9,
    workSummary: {
      reportedHours: 56,
      missingDays: 2
    }
  },
  {
    id: 3,
    name: '台区统一运维平台',
    status: '未开始',
    statusKey: 'pending',
    tab: 'pending',
    start: '2022-10-12',
    end: '2022-12-12',
    progress: 0,
    description: '台区统一运维平台用于汇总台区设备、工单与运维数据。',
    totalMembers: 7,
    workSummary: {
      reportedHours: 0,
      missingDays: 0
    }
  },
  {
    id: 4,
    name: '管廊系统',
    status: '运维中',
    statusKey: 'maintain',
    tab: 'maintain',
    start: '2022-08-20',
    end: '2022-09-20',
    progress: 100,
    description: '管廊系统用于支撑综合管廊设备监控、告警和维护。',
    totalMembers: 6,
    workSummary: {
      reportedHours: 48,
      missingDays: 1
    }
  },
  {
    id: 5,
    name: '视频中台',
    status: '已结束',
    statusKey: 'done',
    tab: 'done',
    start: '2022-03-10',
    end: '2022-05-10',
    progress: 100,
    description: '视频中台用于统一管理视频资源、权限与调阅能力。',
    totalMembers: 10,
    workSummary: {
      reportedHours: 120,
      missingDays: 0
    }
  }
]

const members = {
  1: [
    { id: 1, name: 'admin', role: '项目经理', manager: true, dept: '研创事业部/总经理' },
    { id: 2, name: '李斯', role: '职工', manager: false, dept: '智能平台事业部/前端工程师' },
    { id: 3, name: '钱锟', role: '职工', manager: false, dept: '智能平台事业部/后端工程师' }
  ],
  2: [
    { id: 4, name: '王敏', role: '项目经理', manager: true, dept: '智能平台事业部/项目经理' },
    { id: 5, name: '赵岩', role: '职工', manager: false, dept: '智能平台事业部/测试工程师' }
  ],
  3: [
    { id: 6, name: '周宁', role: '项目经理', manager: true, dept: '运维事业部/项目经理' }
  ],
  4: [
    { id: 7, name: '陈晨', role: '项目经理', manager: true, dept: '运维事业部/总监' }
  ],
  5: [
    { id: 8, name: '吴迪', role: '项目经理', manager: true, dept: '视频平台事业部/项目经理' }
  ]
}

const records = {
  1: {
    report: [
      { month: '2022年08月', total: '18小时', open: false, days: [] },
      { month: '2022年07月', total: '10小时', open: false, days: [] },
      { month: '2022年06月', total: '20小时', open: false, days: [] },
      {
        month: '2022年05月',
        total: '24小时',
        open: true,
        days: [
          { date: '05-05', value: '8小时' },
          { date: '05-06', value: '8小时' },
          { date: '05-07', value: '8小时' }
        ]
      },
      { month: '2022年04月', total: '12小时', open: false, days: [] }
    ],
    miss: [
      { month: '2022年08月', total: '3天', open: false, days: [] },
      { month: '2022年07月', total: '2天', open: false, days: [] },
      { month: '2022年06月', total: '0天', open: false, days: [] },
      {
        month: '2022年05月',
        total: '1天',
        open: true,
        days: [
          { date: '05-01', value: '缺报' },
          { date: '05-02', value: '缺报' },
          { date: '05-03', value: '缺报' }
        ]
      }
    ]
  }
}

module.exports = {
  projects,
  members,
  records
}
