export const mockRecipes = [
  {
    id: 1,
    name: '番茄炒蛋',
    description: '经典家常菜，简单美味，营养丰富，适合新手入门',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
    ingredients: [
      { name: '番茄', amount: '2个' },
      { name: '鸡蛋', amount: '3个' },
      { name: '葱', amount: '适量' },
      { name: '盐', amount: '适量' },
      { name: '糖', amount: '少许' }
    ],
    steps: [
      '番茄洗净切块，鸡蛋打散加少许盐',
      '热锅凉油，倒入蛋液炒至凝固盛出',
      '锅中留底油，放入番茄块翻炒',
      '加入适量盐和糖调味',
      '倒入炒好的鸡蛋，翻炒均匀',
      '撒上葱花即可出锅'
    ]
  },
  {
    id: 2,
    name: '红烧肉',
    description: '色泽红亮，肥而不腻，入口即化，传统名菜',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop',
    ingredients: [
      { name: '五花肉', amount: '500g' },
      { name: '冰糖', amount: '30g' },
      { name: '生抽', amount: '2汤匙' },
      { name: '老抽', amount: '1汤匙' },
      { name: '料酒', amount: '2汤匙' },
      { name: '姜', amount: '3片' },
      { name: '葱', amount: '2段' }
    ],
    steps: [
      '五花肉切块，冷水下锅焯水',
      '锅中放少许油，加入冰糖炒至焦糖色',
      '放入五花肉翻炒上色',
      '加入姜片、葱段、料酒、生抽、老抽',
      '加入适量热水，大火烧开后转小火炖1小时',
      '最后大火收汁即可'
    ]
  },
  {
    id: 3,
    name: '清炒时蔬',
    description: '清淡爽口，营养丰富，保留蔬菜原味，健康之选',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
    ingredients: [
      { name: '青菜', amount: '300g' },
      { name: '蒜', amount: '3瓣' },
      { name: '盐', amount: '适量' },
      { name: '鸡精', amount: '少许' }
    ],
    steps: [
      '青菜洗净沥干，蒜切末',
      '热锅凉油，放入蒜末爆香',
      '放入青菜大火快炒',
      '加入盐和鸡精调味',
      '炒至青菜断生即可出锅'
    ]
  },
  {
    id: 4,
    name: '宫保鸡丁',
    description: '麻辣鲜香，鸡肉嫩滑，花生酥脆，经典川菜',
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=400&h=300&fit=crop',
    ingredients: [
      { name: '鸡胸肉', amount: '300g' },
      { name: '花生米', amount: '50g' },
      { name: '干辣椒', amount: '10个' },
      { name: '花椒', amount: '适量' },
      { name: '葱', amount: '适量' },
      { name: '蒜', amount: '3瓣' },
      { name: '生抽', amount: '2汤匙' },
      { name: '醋', amount: '1汤匙' },
      { name: '糖', amount: '1汤匙' }
    ],
    steps: [
      '鸡胸肉切丁，用料酒、生抽、淀粉腌制15分钟',
      '花生米炒熟备用',
      '调碗汁：生抽、醋、糖、淀粉、水混合',
      '热锅凉油，放入鸡丁滑炒至变色盛出',
      '锅中留底油，放入干辣椒、花椒炒香',
      '放入葱蒜爆香，倒入鸡丁和碗汁翻炒',
      '最后放入花生米翻炒均匀即可'
    ]
  }
]

export const mockShoppingList = [
  { id: 1, name: '番茄', amount: '2个', checked: false },
  { id: 2, name: '鸡蛋', amount: '3个', checked: false },
  { id: 3, name: '五花肉', amount: '500g', checked: true },
  { id: 4, name: '冰糖', amount: '30g', checked: false }
]