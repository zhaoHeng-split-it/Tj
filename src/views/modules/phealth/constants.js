// 老人类别
export const oldmanspecialtypeLabelList = ['高龄老人', '孤寡老人', '低保老人', '空巢老人']
// 饮食习惯
export const eatinghabitsLabelList = [{
  label: '荤素均衡',
  value: '0'
}, {
  label: '荤食为主',
  value: '1'
}, {
  label: '素食为主',
  value: '2'
}, {
  label: '嗜盐',
  value: '3'
}, {
  label: '嗜油',
  value: '4'
}, {
  label: '嗜糖',
  value: '5'
}]
// 症状
export const symptomLabelList = [
  { name: '无症状', index: '0', checked: false },
  { name: '头痛', index: '1', checked: false },
  { name: '头晕', index: '2', checked: false },
  { name: '心悸', index: '3', checked: false },
  { name: '胸闷', index: '4', checked: false },
  { name: '胸痛', index: '5', checked: false },
  { name: '慢性咳嗽', index: '6', checked: false },
  { name: '咳痰', index: '7', checked: false },
  { name: '呼吸困难', index: '8', checked: false },
  { name: '多饮', index: '9', checked: false },
  { name: '多尿', index: '10', checked: false },
  { name: '体重下降', index: '11', checked: false },
  { name: '乏力', index: '12', checked: false },
  { name: '关节肿痛', index: '13', checked: false },
  { name: '视力模糊', index: '14', checked: false },
  { name: '手脚麻木', index: '15', checked: false },
  { name: '尿急', index: '16', checked: false },
  { name: '尿痛', index: '17', checked: false },
  { name: '便秘', index: '18', checked: false },
  { name: '腹泻', index: '19', checked: false },
  { name: '恶心呕吐', index: '20', checked: false },
  { name: '眼花', index: '21', checked: false },
  { name: '耳鸣', index: '22', checked: false },
  { name: '乳房胀痛', index: '23', checked: false },
  { name: '其他', index: '24', checked: false }
]
// 毒物种类
export const zhiYeBaoLuLabelList = [
  {
    value: '0',
    label: '物理因素'
  },
  {
    value: '1',
    label: '粉尘'
  },
  {
    value: '2',
    label: '其它'
  },
  {
    value: '3',
    label: '放射物质'
  },
  {
    value: '4',
    label: '化学物质'
  }
]
// 药品使用方式
export const medicineWays = [
  {
    value: '口服',
    label: '口服'
  },
  {
    value: '皮下',
    label: '皮下'
  },
  {
    value: '皮内',
    label: '皮内'
  }
]
// 脑血管疾病
export const naoXueGuanJiBingLabelList = [
  {
    label: '未发现',
    value: '0'
  }, {
    label: '缺血性卒中',
    value: '1'
  }, {
    label: '脑出血',
    value: '2'
  }, {
    label: '蛛网膜下腔出血',
    value: '3'
  }, {
    label: '短暂性缺血发作',
    value: '4'
  }, {
    label: '其他',
    value: '999'
  }
]
// 肾脏疾病
export const shenZangJiBingLabelList = [
  {
    label: '未发现',
    value: '0'
  }, {
    label: '糖尿病肾病',
    value: '1'
  }, {
    label: '肾功能衰竭',
    value: '2'
  }, {
    label: '急性肾炎',
    value: '3'
  }, {
    label: '慢性肾炎',
    value: '4'
  }, {
    label: '其他',
    value: '999'
  }
]
// 心脏疾病
export const xinZangJiBingLabelList = [
  {
    label: '未发现',
    value: '0'
  }, {
    label: '心肌梗死',
    value: '1'
  }, {
    label: '心绞痛',
    value: '2'
  }, {
    label: '冠状动脉血运重建',
    value: '3'
  }, {
    label: '充血性心力衰竭',
    value: '4'
  }, {
    label: '心前区疼痛',
    value: '5'
  }, {
    label: '其他',
    value: '999'
  }
]
// 血管疾病
export const xueGuanJiBingLabelList = [
  {
    label: '未发现',
    value: '0'
  }, {
    label: '夹层动脉瘤',
    value: '1'
  }, {
    label: '动脉闭塞性疾病',
    value: '2'
  }, {
    label: '其他',
    value: '999'
  }
]
// 眼部疾病
export const yanBuJiBingLabelList = [
  {
    label: '未发现',
    value: '0'
  }, {
    label: '视网膜出血或渗出',
    value: '1'
  }, {
    label: '视乳头水肿',
    value: '2'
  }, {
    label: '白内障',
    value: '3'
  }, {
    label: '其他',
    value: '999'
  }
]
export function parseJSON (str) {
  try {
    return JSON.parse(str) || []
  } catch (error) {
    return []
  }
}
export function stringifyJSON (data) {
  return JSON.stringify(data)
}
// 封装表单字段初始化逻辑
export function initFormField (field, defaultValue) {
  return field ? parseJSON(field) : defaultValue
}
