// 请求API接口
import {
    postApi // POST请求
} from '@/api/api.js'

export default {
    el: 'app',
    data() {
        return {

            // 选项
            name: '', // 姓名
            sex: 1, // 性别（0:女。1:男）
            occupy: '', // 占事
            date: '', // 日期
            dateType: 0, // 日期类型（0:公历。1:农历）
            leapMonthType: 0, // 闰月类型（0:不使用闰月。1:使用闰月）
            xuShiSuiType: 0, // 虚实岁类型（0:虚岁。1:实岁）
            jieQiType: 1, // 节气类型（0:按天计算。1:按分钟计算）
            paiPanType: 3, // 排盘类型（0:年家。1:月家。2:日家。3:时家）
            zhiShiType: 0, // 值使类型（0:天禽星为值符时，用[死门]为值使。1:天禽星为值符时，根据阴阳遁判断。2:天禽星为值符时，根据节气判断）
            yueJiaQiJuType: 0, // 月家起局类型（0:使用年支起局。1:使用年干支的符头地支起局）
            yearGanZhiType: 2, // 年干支类型（0:以正月初一作为新年的开始。1:以立春当天作为新年的开始。2:以立春交接时刻作为新年的开始）
            monthGanZhiType: 1, // 月干支类型（0:以节交接当天起算。1:以节交接时刻起算）
            dayGanZhiType: 0, // 日干支类型（0:晚子时日柱按明天。1:晚子时日柱按当天）

            sexOptions: [
                { value: 1, label: '男' },
                { value: 0, label: '女' }
            ],
            dateTypeOptions: [
                { value: 0, label: '公历' },
                { value: 1, label: '农历' }
            ],
            leapMonthTypeOptions: [
                { value: 0, label: '非闰月' },
                { value: 1, label: '闰月' }
            ],
            xuShiSuiTypeOptions: [
                { value: 0, label: '虚岁' },
                { value: 1, label: '实岁' }
            ],
            jieQiTypeOptions: [
                { value: 0, label: '按天计算' },
                { value: 1, label: '按分钟计算' }
            ],
            paiPanTypeOptions: [
                { value: 0, label: '年家' },
                { value: 1, label: '月家' },
                { value: 2, label: '日家' },
                { value: 3, label: '时家' }
            ],
            zhiShiTypeOptions: [
                { value: 0, label: '天禽星为值符时，用[死门]为值使' },
                { value: 1, label: '天禽星为值符时，根据阴阳遁判断' },
                { value: 2, label: '天禽星为值符时，根据节气判断' }
            ],
            yueJiaQiJuTypeOptions: [
                { value: 0, label: '使用年支起局' },
                { value: 1, label: '使用年干支的符头地支起局' }
            ],
            yearGanZhiTypeOptions: [
                { value: 0, label: '以正月初一作为新年的开始' },
                { value: 1, label: '以立春当天作为新年的开始' },
                { value: 2, label: '以立春交接时刻作为新年的开始' }
            ],
            monthGanZhiTypeOptions: [
                { value: 0, label: '以节交接当天起算' },
                { value: 1, label: '以节交接时刻起算' }
            ],
            dayGanZhiTypeOptions: [
                { value: 0, label: '晚子时日干支算当天' },
                { value: 1, label: '晚子时日干支算明天' }
            ],


            // 数据
            data: {}, // 数据
            isData: false, // 数据状态（true:存在。false:不存在）
            dataPage: 1, // 数据显示界面（1:基础信息。2:更多信息）

            luoGong: 1, // 落宫
            houTianBaGuaGong: [4, 9, 2, 3, 5, 7, 8, 1, 6], // 后天八卦宫位
            houTianBaGuaGongName: ['巽四', '离九', '坤二', '震三', '中五', '兑七', '艮八', '坎一', '乾六'], // 后天八卦宫位名称
            houTianBaGuaGongName2: ['坎一', '坤二', '震三', '巽四', '中五', '乾六', '兑七', '艮八', '离九'], // 后天八卦宫位名称2
            jiuGongDiZhi: [['子'], ['未', '申'], ['卯'], ['辰', '巳'], [], ['戌', '亥'], ['酉'], ['丑', '寅'], ['午']], // 九宫地支
            keyingTab: '1', // 默认显示十干克应


            // 其他
            muColor: '#00ad00', // 五行木颜色
            huoColor: '#d40000', // 五行火颜色
            tuColor: '#b16400', // 五行土颜色
            jinColor: '#efa800', // 五行金颜色
            shuiColor: '#2e83f6' // 五行水颜色

        }
    },
    watch: {

    },
    created() {
        this.date = new Date();
    },
    mounted() {
    },
    methods: {

        /**
         * 开始排盘
         */
        paiPanMethod() {

            // 条件构造
            let query = {
                name: this.name, // 姓名
                sex: this.sex, // 性别（0:女。1:男）
                occupy: this.occupy, // 占事
                date: this.date, // 日期
                dateType: this.dateType, // 日期类型（0:公历。1:农历）
                leapMonthType: this.leapMonthType, // 闰月类型（0:不使用闰月。1:使用闰月）
                xuShiSuiType: this.xuShiSuiType, // 虚实岁类型（0:虚岁。1:实岁）
                jieQiType: this.jieQiType, // 节气类型（0:按天计算。1:按分钟计算）
                paiPanType: this.paiPanType, // 排盘类型
                yearGanZhiType: this.yearGanZhiType, // 年干支类型（0:以正月初一作为新年的开始。1:以立春当天作为新年的开始。2:以立春交接时刻作为新年的开始）
                monthGanZhiType: this.monthGanZhiType, // 月干支类型（0:以节交接当天起算。1:以节交接时刻起算）
                dayGanZhiType: this.dayGanZhiType // 日干支类型（0:晚子时日柱按明天。1:晚子时日柱按当天）
            }

            // 发送请求
            postApi('/qiMenDunJia/paiPan', query).then((res) => {
                if (String(res.data.code) === '200' && null !== res.data.data) {
                    var data = res.data.data;
                    this.data = data; // 排盘数据
                    this.isData = true; // 数据状态（true:存在。false:不存在）

                    window.scroll(0, 0);

                }
            })

        },

        /**
         * 点击九宫
         * 
         * @param luoGong 落宫
         */
        gongMethod(luoGong) {

            this.luoGong = luoGong;

        },

        /**
         * 返回排盘
         */
        fanHuiPaiPanMethod() {

            this.isData = false; // 数据状态（true:存在。false:不存在）
            this.dataPage = 1; // 数据显示界面（1:基础信息。2:更多信息）
            this.data = {}; // 数据
            this.luoGong = 1; // 落宫
            this.keyingTab = '1'; // 默认显示十干克应
            
            window.scroll(0, 0);

        },

        /**
         * 切换为基础信息
         */
        jiChuMethod() {

            this.dataPage = 1; // 数据显示界面（1:基础信息。2:更多信息）

        },

        /**
         * 切换为更多信息
         */
        gengDuoMethod() {

            this.dataPage = 2; // 数据显示界面（1:基础信息。2:更多信息）

        },

        /**
         * 干支高亮（区分阴阳）
         * 
         * @param ganOrZhi 天干或地支
         */
        ganZhiGaoLiangMethod(ganOrZhi) {

            // 阳干支
            if ('甲' === ganOrZhi || '寅' === ganOrZhi) return ('<font color="' + this.muColor + '">' + ganOrZhi + '</font>');
            if ('丙' === ganOrZhi || '午' === ganOrZhi) return ('<font color="' + this.huoColor + '">' + ganOrZhi + '</font>');
            if ('戊' === ganOrZhi || '辰' === ganOrZhi || '戌' === ganOrZhi) return ('<font color="' + this.tuColor + '">' + ganOrZhi + '</font>');
            if ('庚' === ganOrZhi || '申' === ganOrZhi) return ('<font color="' + this.jinColor + '">' + ganOrZhi + '</font>');
            if ('壬' === ganOrZhi || '子' === ganOrZhi) return ('<font color="' + this.shuiColor + '">' + ganOrZhi + '</font>');

            // 阴干支
            if ('乙' === ganOrZhi || '卯' === ganOrZhi) {
                if (this.ganZhiYinYang) return ('<font color="' + this.muColor + '"><i>' + ganOrZhi + '</i></font>');
                return ('<font color="' + this.muColor + '">' + ganOrZhi + '</font>');
            }
            if ('丁' === ganOrZhi || '巳' === ganOrZhi) {
                if (this.ganZhiYinYang) return ('<font color="' + this.huoColor + '"><i>' + ganOrZhi + '</i></font>');
                return ('<font color="' + this.huoColor + '">' + ganOrZhi + '</font>');
            }
            if ('己' === ganOrZhi || '丑' === ganOrZhi || '未' === ganOrZhi) {
                if (this.ganZhiYinYang) return ('<font color="' + this.tuColor + '"><i>' + ganOrZhi + '</i></font>');
                return ('<font color="' + this.tuColor + '">' + ganOrZhi + '</font>');
            }
            if ('辛' === ganOrZhi || '酉' === ganOrZhi) {
                if (this.ganZhiYinYang) return ('<font color="' + this.jinColor + '"><i>' + ganOrZhi + '</i></font>');
                return ('<font color="' + this.jinColor + '">' + ganOrZhi + '</font>');
            }
            if ('癸' === ganOrZhi || '亥' === ganOrZhi) {
                if (this.ganZhiYinYang) return ('<font color="' + this.shuiColor + '"><i>' + ganOrZhi + '</i></font>');
                return ('<font color="' + this.shuiColor + '">' + ganOrZhi + '</font>');
            }

        },

        /**
         * 干支高亮2（区分阴阳）
         * 
         * @param ganZhi 干支
         */
        ganZhiGaoLiangMethod2(ganZhi) {

            let gan = ganZhi.substring(0, 1); // 天干
            let zhi = ganZhi.substring(1, 2); // 地支

            if ('甲' === gan) {
                gan = ('<font color="' + this.muColor + '">' + gan + '</font>');
            } else if ('丙' === gan) {
                gan = ('<font color="' + this.huoColor + '">' + gan + '</font>');
            } else if ('戊' === gan) {
                gan = ('<font color="' + this.tuColor + '">' + gan + '</font>');
            } else if ('庚' === gan) {
                gan = ('<font color="' + this.jinColor + '">' + gan + '</font>');
            } else if ('壬' === gan) {
                gan = ('<font color="' + this.shuiColor + '">' + gan + '</font>');
            } else if ('乙' === gan) {
                gan = this.ganZhiYinYang ? ('<font color="' + this.muColor + '"><i>' + gan + '</i></font>') : ('<font color="' + this.muColor + '">' + gan + '</font>');
            } else if ('丁' === gan) {
                gan = this.ganZhiYinYang ? ('<font color="' + this.huoColor + '"><i>' + gan + '</i></font>') : ('<font color="' + this.huoColor + '">' + gan + '</font>');
            } else if ('己' === gan) {
                gan = this.ganZhiYinYang ? ('<font color="' + this.tuColor + '"><i>' + gan + '</i></font>') : ('<font color="' + this.tuColor + '">' + gan + '</font>');
            } else if ('辛' === gan) {
                gan = this.ganZhiYinYang ? ('<font color="' + this.jinColor + '"><i>' + gan + '</i></font>') : ('<font color="' + this.jinColor + '">' + gan + '</font>');
            } else if ('癸' === gan) {
                gan = this.ganZhiYinYang ? ('<font color="' + this.shuiColor + '"><i>' + gan + '</i></font>') : ('<font color="' + this.shuiColor + '">' + gan + '</font>');
            }

            if ('寅' === zhi) {
                zhi = ('<font color="' + this.muColor + '">' + zhi + '</font>');
            } else if ('午' === zhi) {
                zhi = ('<font color="' + this.huoColor + '">' + zhi + '</font>');
            } else if ('辰' === zhi || '戌' === zhi) {
                zhi = ('<font color="' + this.tuColor + '">' + zhi + '</font>');
            } else if ('申' === zhi) {
                zhi = ('<font color="' + this.jinColor + '">' + zhi + '</font>');
            } else if ('子' === zhi) {
                zhi = ('<font color="' + this.shuiColor + '">' + zhi + '</font>');
            } else if ('卯' === zhi) {
                zhi = this.ganZhiYinYang ? ('<font color="' + this.muColor + '"><i>' + zhi + '</i></font>') : ('<font color="' + this.muColor + '">' + zhi + '</font>');
            } else if ('巳' === zhi) {
                zhi = this.ganZhiYinYang ? ('<font color="' + this.huoColor + '"><i>' + zhi + '</i></font>') : ('<font color="' + this.huoColor + '">' + zhi + '</font>');
            } else if ('丑' === zhi || '未' == zhi) {
                zhi = this.ganZhiYinYang ? ('<font color="' + this.tuColor + '"><i>' + zhi + '</i></font>') : ('<font color="' + this.tuColor + '">' + zhi + '</font>');
            } else if ('酉' === zhi) {
                zhi = this.ganZhiYinYang ? ('<font color="' + this.jinColor + '"><i>' + zhi + '</i></font>') : ('<font color="' + this.jinColor + '">' + zhi + '</font>');
            } else if ('亥' === zhi) {
                zhi = this.ganZhiYinYang ? ('<font color="' + this.shuiColor + '"><i>' + zhi + '</i></font>') : ('<font color="' + this.shuiColor + '">' + zhi + '</font>');
            }

            return gan + zhi;

        },

        /**
         * 干支五行高亮
         * 
         * @param ganOrZhi 天干或地支
         */
        ganZhiInWuXingGaoLiangMethod(ganOrZhi) {

            if ('甲' === ganOrZhi || '乙' === ganOrZhi || '寅' === ganOrZhi || '卯' === ganOrZhi) {
                return ('<font color="' + this.muColor + '">木</font>');
            }
            if ('丙' === ganOrZhi || '丁' === ganOrZhi || '巳' === ganOrZhi || '午' === ganOrZhi) {
                return ('<font color="' + this.huoColor + '">火</font>');
            }
            if ('戊' === ganOrZhi || '己' === ganOrZhi || '辰' === ganOrZhi || '戌' === ganOrZhi || '丑' === ganOrZhi || '未' === ganOrZhi) {
                return ('<font color="' + this.tuColor + '">土</font>');
            }
            if ('庚' === ganOrZhi || '辛' === ganOrZhi || '申' === ganOrZhi || '酉' === ganOrZhi) {
                return ('<font color="' + this.jinColor + '">金</font>');
            }
            if ('壬' === ganOrZhi || '癸' === ganOrZhi || '亥' === ganOrZhi || '子' === ganOrZhi) {
                return ('<font color="' + this.shuiColor + '">水</font>');
            }

        },

        /**
         * 五行高亮
         * 
         * @param wuXing 五行
         */
        wuXingGaoLiangMethod(wuXing) {

            let data = '';
            for (var i = 0; i < wuXing.length; i++) {
                if ('木' === wuXing[i]) {
                    data += ('<font color=' + this.muColor + '">木</font>');
                } else if ('火' === wuXing[i]) {
                    data += ('<font color="' + this.huoColor + '">火</font>');
                } else if ('土' === wuXing[i]) {
                    data += ('<font color="' + this.tuColor + '">土</font>');
                } else if ('金' === wuXing[i]) {
                    data += ('<font color="' + this.jinColor + '">金</font>');
                } else if ('水' === wuXing[i]) {
                    data += ('<font color="' + this.shuiColor + '">水</font>');
                }
            }

            return data;

        },

        /**
         * 五行高亮2
         * 
         * @param wuXing 两个五行
         */
        wuXingGaoLiangMethod2(wuXing) {

            let l = wuXing.substring(0, 1);

            if ('木' === l) {
                return ('<font color="' + this.muColor + '">' + wuXing + '</font>');
            }
            if ('火' === l) {
                return ('<font color="' + this.huoColor + '">' + wuXing + '</font>');
            }
            if ('土' === l) {
                return ('<font color="' + this.tuColor + '">' + wuXing + '</font>');
            }
            if ('金' === l) {
                return ('<font color="' + this.jinColor + '">' + wuXing + '</font>');
            }
            if ('水' === l) {
                return ('<font color="' + this.shuiColor + '">' + wuXing + '</font>');
            }

        },

        /**
         * 后天八卦宫位名称颜色
         * 
         * @param name 九宫名称
         */
        houTianBaGuaGongNameColorMethod(name) {

            if ('' === name || null === name || undefined === name) return name;

            if ('坎一' === name) {
                return ('<font color="' + this.shuiColor + '">坎一宫</font>');
            }
            if ('坤二' === name) {
                return ('<font color="' + this.tuColor + '">坤二宫</font>');
            }
            if ('震三' === name) {
                return ('<font color="' + this.muColor + '">震三宫</font>');
            }
            if ('巽四' === name) {
                return ('<font color="' + this.muColor + '">巽四宫</font>');
            }
            if ('中五' === name) {
                return ('<font color="' + this.tuColor + '">中五宫</font>');
            }
            if ('乾六' === name) {
                return ('<font color="' + this.jinColor + '">乾六宫</font>');
            }
            if ('兑七' === name) {
                return ('<font color="' + this.jinColor + '">兑七宫</font>');
            }
            if ('艮八' === name) {
                return ('<font color="' + this.tuColor + '">艮八宫</font>');
            }
            if ('离九' === name) {
                return ('<font color="' + this.huoColor + '">离九宫</font>');
            }

        },

        /**
         * 六仪击邢、三奇入墓、门迫颜色
         * 
         * @param data 数据
         * @param link 状态
         */
        xingMuPoStatusMethod(data, link) {

            if ('' === link || null === link || undefined === link) return data;

            if ('击邢' === link) {
                return ('<font color="#d30505"><b>' + data + '</b></font>');
            }
            if ('入墓' === link) {
                return ('<font color="#d3a12d"><b>' + data + '</b></font>');
            }
            if ('击邢入墓' === link) {
                return ('<font color="#4d89e4"><b>' + data + '</b></font>');
            }
            if ('门迫' === link) {
                return ('<font color="#9b4de4"><b>' + data + '</b></font>');
            }

        }

    }
}
