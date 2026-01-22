package xuan.utils;

import org.junit.Test;
import xuan.utils.qimen.QiMenDunJia;
import xuan.utils.qimen.settings.QiMenDunJiaJiChuSetting;

import java.util.Date;

/**
 * 奇门遁甲测试
 *
 * @author 善待
 */
public class QiMenDunJiaTest {

    /**
     * 奇门排盘
     */
    @Test
    public void qiMenDunJiaTest() {

        // 1、基础设置
        QiMenDunJiaJiChuSetting qiMenDunJiaJiChuSetting = new QiMenDunJiaJiChuSetting();
        qiMenDunJiaJiChuSetting.setName("某人"); // 姓名
        qiMenDunJiaJiChuSetting.setOccupy("某事"); // 占事
        qiMenDunJiaJiChuSetting.setSex(1); // 性别（0:女。1:男）
        qiMenDunJiaJiChuSetting.setDate(new Date(2024 - 1900, 1 - 1, 1, 0, 0, 0)); // 日期
        qiMenDunJiaJiChuSetting.setDateType(0); // 日期类型（0:公历。1:农历）
        qiMenDunJiaJiChuSetting.setLeapMonthType(0); // 闰月类型，日期类型为1时生效（0:不使用闰月。1:使用闰月）
        qiMenDunJiaJiChuSetting.setXuShiSuiType(0); // 虚实岁类型（0:虚岁。1:实岁）
        qiMenDunJiaJiChuSetting.setJieQiType(1); // 节气类型（0:按天计算。1:按分钟计算）
        qiMenDunJiaJiChuSetting.setPaiPanType(3); // 排盘类型（0:年家。1:月家。2:日家。3:时家）
        qiMenDunJiaJiChuSetting.setZhiShiType(0); // 值使类型（0:天禽星为值符时，用[死门]为值使。1:天禽星为值符时，根据阴阳遁判断。2:天禽星为值符时，根据节气判断）
        qiMenDunJiaJiChuSetting.setYueJiaQiJuType(1); // 月家起局类型，排盘类型为1时生效（0:使用年支起局。1:使用年干支的符头地支起局）
        qiMenDunJiaJiChuSetting.setYearGanZhiType(2); // 年干支类型（0:以正月初一作为新年的开始。1:以立春当天作为新年的开始。2:以立春交接的时刻作为新年的开始）
        qiMenDunJiaJiChuSetting.setMonthGanZhiType(1); // 月干支类型（0:以节交接当天起算。1:以节交接时刻起算）
        qiMenDunJiaJiChuSetting.setDayGanZhiType(0); // 日干支类型（0:晚子时日干支算当天。1:晚子时日干支算明天）


        // 2、初始化
        QiMenDunJia qiMenDunJia = new QiMenDunJia(qiMenDunJiaJiChuSetting);


        // 3、数据
        System.out.println("⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐");
        System.out.println("⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐ ☯ 奇门遁甲 ☯ ⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐");
        System.out.println("⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐\n");

        System.out.println("公历日期（Solar型）：" + qiMenDunJia.getSolar());
        System.out.println("农历日期（Lunar型）：" + qiMenDunJia.getLunar());
        System.out.println("公历日期（String型）：" + qiMenDunJia.getSolarStr());
        System.out.println("农历日期（String型）：" + qiMenDunJia.getLunarStr());
        System.out.println("公历日期（Date型）：" + qiMenDunJia.getSolarDate());
        System.out.println("农历日期（Date型）：" + qiMenDunJia.getLunarDate());

        System.out.println("\n--------------------------------------------------------------------------------------------------------------\n");

        System.out.println("姓名：" + qiMenDunJia.getName());
        System.out.println("性别：" + qiMenDunJia.getSex());
        System.out.println("年龄：" + qiMenDunJia.getAge() + "岁");
        System.out.println("占事：" + qiMenDunJia.getOccupy());
        System.out.println("造：" + qiMenDunJia.getZao());
        System.out.println("星期：" + qiMenDunJia.getXingQi());
        System.out.println("季节：" + qiMenDunJia.getJiJie());
        System.out.println("生肖：" + qiMenDunJia.getShengXiao());
        System.out.println("星座：" + qiMenDunJia.getXingZuo());
        System.out.println("五不遇时：" + qiMenDunJia.getWuBuYuShi());

        System.out.println("\n--------------------------------------------------------------------------------------------------------------\n");

        System.out.println("年干：" + qiMenDunJia.getYearGan());
        System.out.println("月干：" + qiMenDunJia.getMonthGan());
        System.out.println("日干：" + qiMenDunJia.getDayGan());
        System.out.println("时干：" + qiMenDunJia.getHourGan());

        System.out.println("\n--------------------------------------------------------------------------------------------------------------\n");

        System.out.println("年支：" + qiMenDunJia.getYearZhi());
        System.out.println("月支：" + qiMenDunJia.getMonthZhi());
        System.out.println("日支：" + qiMenDunJia.getDayZhi());
        System.out.println("时支：" + qiMenDunJia.getHourZhi());

        System.out.println("\n--------------------------------------------------------------------------------------------------------------\n");

        System.out.println("年干支：" + qiMenDunJia.getYearGanZhi());
        System.out.println("月干支：" + qiMenDunJia.getMonthGanZhi());
        System.out.println("日干支：" + qiMenDunJia.getDayGanZhi());
        System.out.println("时干支：" + qiMenDunJia.getHourGanZhi());

        System.out.println("\n--------------------------------------------------------------------------------------------------------------\n");

        System.out.println("年干五行：" + qiMenDunJia.getYearGanWuXing());
        System.out.println("月干五行：" + qiMenDunJia.getMonthGanWuXing());
        System.out.println("日干五行：" + qiMenDunJia.getDayGanWuXing());
        System.out.println("时干五行：" + qiMenDunJia.getHourGanWuXing());

        System.out.println("\n--------------------------------------------------------------------------------------------------------------\n");

        System.out.println("年支五行：" + qiMenDunJia.getYearZhiWuXing());
        System.out.println("月支五行：" + qiMenDunJia.getMonthZhiWuXing());
        System.out.println("日支五行：" + qiMenDunJia.getDayZhiWuXing());
        System.out.println("时支五行：" + qiMenDunJia.getHourZhiWuXing());

        System.out.println("\n--------------------------------------------------------------------------------------------------------------\n");

        System.out.println("年干支五行：" + qiMenDunJia.getYearGanZhiWuXing());
        System.out.println("月干支五行：" + qiMenDunJia.getMonthGanZhiWuXing());
        System.out.println("日干支五行：" + qiMenDunJia.getDayGanZhiWuXing());
        System.out.println("时干支五行：" + qiMenDunJia.getHourGanZhiWuXing());

        System.out.println("\n--------------------------------------------------------------------------------------------------------------\n");

        System.out.println("年干支纳音：" + qiMenDunJia.getYearGanZhiNaYin());
        System.out.println("月干支纳音：" + qiMenDunJia.getMonthGanZhiNaYin());
        System.out.println("日干支纳音：" + qiMenDunJia.getDayGanZhiNaYin());
        System.out.println("时干支纳音：" + qiMenDunJia.getHourGanZhiNaYin());

        System.out.println("\n--------------------------------------------------------------------------------------------------------------\n");

        System.out.println("年干支空亡：" + qiMenDunJia.getYearGanZhiKongWang());
        System.out.println("月干支空亡：" + qiMenDunJia.getMonthGanZhiKongWang());
        System.out.println("日干支空亡：" + qiMenDunJia.getDayGanZhiKongWang());
        System.out.println("时干支空亡：" + qiMenDunJia.getHourGanZhiKongWang());

        System.out.println("\n--------------------------------------------------------------------------------------------------------------\n");

        System.out.println("上一节：" + qiMenDunJia.getPrevJie());
        System.out.println("上一节日期：" + qiMenDunJia.getPrevJieDateStr());
        System.out.println("距上一节天数：" + qiMenDunJia.getPrevJieDay());
        System.out.println();
        System.out.println("下一节：" + qiMenDunJia.getNextJie());
        System.out.println("下一节日期：" + qiMenDunJia.getNextJieDateStr());
        System.out.println("距下一节天数：" + qiMenDunJia.getNextJieDay());
        System.out.println();
        System.out.println("出生节：" + qiMenDunJia.getChuShengJie());

        System.out.println("\n--------------------------------------------------------------------------------------------------------------\n");

        System.out.println("上一气：" + qiMenDunJia.getPrevQi());
        System.out.println("上一气日期：" + qiMenDunJia.getPrevQiDateStr());
        System.out.println("距上一气天数：" + qiMenDunJia.getPrevQiDay());
        System.out.println();
        System.out.println("下一气：" + qiMenDunJia.getNextQi());
        System.out.println("下一气日期：" + qiMenDunJia.getNextQiDateStr());
        System.out.println("距下一气天数：" + qiMenDunJia.getNextQiDay());
        System.out.println();
        System.out.println("出生气：" + qiMenDunJia.getChuShengQi());

        System.out.println("\n--------------------------------------------------------------------------------------------------------------\n");

        System.out.println("月相：" + qiMenDunJia.getYueXiang());
        System.out.println("月将：" + qiMenDunJia.getYueJiang());
        System.out.println("月将神：" + qiMenDunJia.getYueJiangShen());

        System.out.println("\n--------------------------------------------------------------------------------------------------------------\n");

        System.out.println("符头：" + qiMenDunJia.getFuTou());
        System.out.println("节气：" + qiMenDunJia.getJieQi());
        System.out.println("三元：" + qiMenDunJia.getSanYuan());
        System.out.println("局数：" + qiMenDunJia.getJuShu());
        System.out.println("阴阳遁：" + qiMenDunJia.getYinYangDun());
        System.out.println("旬首：" + qiMenDunJia.getXunShou());
        System.out.println("旬首仪仗：" + qiMenDunJia.getXunShouYiZhang());
        System.out.println("值符：" + qiMenDunJia.getZhiFu());
        System.out.println("值使：" + qiMenDunJia.getZhiShi());

        System.out.println("\n--------------------------------------------------------------------------------------------------------------\n");

        System.out.println("六甲旬空：" + qiMenDunJia.getLiuJiaXunKong());
        System.out.println("六甲旬空落宫：" + qiMenDunJia.getLiuJiaXunKongGongWei());
        System.out.println("六甲旬空落宫标识：" + qiMenDunJia.getLiuJiaXunKongGongWeiMark());

        System.out.println("\n--------------------------------------------------------------------------------------------------------------\n");

        System.out.println("驿马：" + qiMenDunJia.getYiMa());
        System.out.println("驿马落宫：" + qiMenDunJia.getYiMaGongWei());
        System.out.println("驿马落宫标识：" + qiMenDunJia.getYiMaGongWeiMark());

        System.out.println("\n--------------------------------------------------------------------------------------------------------------\n");

        System.out.println("★地盘：" + qiMenDunJia.getDiPan());
        System.out.println("★天盘：" + qiMenDunJia.getTianPan());
        System.out.println("★人盘：" + qiMenDunJia.getRenPan());
        System.out.println("★神盘：" + qiMenDunJia.getShenPan());
        System.out.println();
        System.out.println("天盘奇仪（不包含[天禽星]）：" + qiMenDunJia.getTianPanQiYiTianQinNo());
        System.out.println("天盘奇仪（只包含[天禽星]）：" + qiMenDunJia.getTianPanQiYiTianQinYes());

        System.out.println("\n--------------------------------------------------------------------------------------------------------------\n");

        System.out.println("天乙：" + qiMenDunJia.getTianYi());
        System.out.println("地乙：" + qiMenDunJia.getDiYi());
        System.out.println("太乙：" + qiMenDunJia.getTaiYi());

        System.out.println("\n--------------------------------------------------------------------------------------------------------------\n");

        System.out.println("九遁：" + qiMenDunJia.getJiuDun());

        System.out.println("\n--------------------------------------------------------------------------------------------------------------\n");

        System.out.println("内外宫位标识：" + qiMenDunJia.getNeiWaiGongWeiMark());
        System.out.println("内外宫位信息：" + qiMenDunJia.getNeiWaiGongWeiInfo());

        System.out.println("\n--------------------------------------------------------------------------------------------------------------\n");

        System.out.println("天门：" + qiMenDunJia.getTianMen());
        System.out.println("地户：" + qiMenDunJia.getDiHu());

        System.out.println("\n--------------------------------------------------------------------------------------------------------------\n");

        System.out.println("伏吟：" + qiMenDunJia.getFuYin());
        System.out.println("反吟：" + qiMenDunJia.getFanYin());

        System.out.println("\n--------------------------------------------------------------------------------------------------------------\n");

        System.out.println("六仪击刑：" + qiMenDunJia.getLiuYiJiXing());
        System.out.println("奇仪入墓：" + qiMenDunJia.getQiYiRuMu());

        System.out.println("\n--------------------------------------------------------------------------------------------------------------\n");

        System.out.println("六仪击刑、奇仪入墓状态（不包含[天禽星]）：" + qiMenDunJia.getLiuYiJiXingRuMuTianQinNoStatus());
        System.out.println("六仪击刑、奇仪入墓状态（只包含[天禽星]）：" + qiMenDunJia.getLiuYiJiXingRuMuTianQinYesStatus());
        System.out.println("门迫状态：" + qiMenDunJia.getMenPoStatus());

        System.out.println("\n--------------------------------------------------------------------------------------------------------------\n");

        System.out.println("十干克应：" + qiMenDunJia.getShiGanKeYing());
        System.out.println();
        System.out.println("八门克应：" + qiMenDunJia.getBaMenKeYing());
        System.out.println();
        System.out.println("八门静应：" + qiMenDunJia.getBaMenJingYing());
        System.out.println();
        System.out.println("八门动应：" + qiMenDunJia.getBaMenDongYing());
        System.out.println();
        System.out.println("星门克应：" + qiMenDunJia.getXingMenKeYing());
        System.out.println();
        System.out.println("九星时应：" + qiMenDunJia.getJiuXingShiYing());

        System.out.println("\n--------------------------------------------------------------------------------------------------------------\n");

        System.out.println("八卦旺衰：" + qiMenDunJia.getBaGuaWangShuai());
        System.out.println();
        System.out.println("八门旺衰：" + qiMenDunJia.getBaMenWangShuai());
        System.out.println();
        System.out.println("九星旺衰：" + qiMenDunJia.getJiuXingWangShuai());

        System.out.println("\n----------------------------------------------------------------------------------------------------------------\n");

        System.out.println("八神落宫状态：" + qiMenDunJia.getBaShenLuoGongStatus());
        System.out.println();
        System.out.println("八门落宫状态：" + qiMenDunJia.getBaMenLuoGongStatus());
        System.out.println();
        System.out.println("九星落宫状态：" + qiMenDunJia.getJiuXingLuoGongStatus());

        System.out.println("\n--------------------------------------------------------------------------------------------------------------\n");

        System.out.println("地盘奇仪与落宫地支的关系：" + qiMenDunJia.getDiPanQiYiLuoGongLink());
        System.out.println();
        System.out.println("天盘奇仪与落宫地支的关系（不包含[天禽星]）：" + qiMenDunJia.getTianPanQiYiLuoGongTianQinNoLink());
        System.out.println();
        System.out.println("天盘奇仪与落宫地支的关系（只包含[天禽星]）：" + qiMenDunJia.getTianPanQiYiLuoGongTianQinYesLink());

    }


}
