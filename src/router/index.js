import { createRouter, createWebHistory } from "vue-router";
import home from "../views/home.vue";
import homePage from "../views/homePage.vue";
import field from "../views/field.vue";
import userManage from "../views/userManage.vue";
import priceManage from "../views/priceManage.vue";
import invoiceManage from "../views/invoiceManage.vue";
import report from "../views/report.vue";
import dailyReport from "@/components/report/dailyReport.vue";
import weeklyReport from "@/components/report/weeklyReport.vue";
import monthlyReport from "@/components/report/monthlyReport.vue";
import yearlyReport from "@/components/report/yearlyReport.vue";
import warningManage from "../views/warningManage.vue";
import field3 from "../views/field3.vue";
import login from "../views/login.vue";
import reportManage from "../views/reportManage.vue";
import smsConfiguration from "@/components/reportManage/smsConfiguration.vue";
import smsRecord from "@/components/reportManage/smsRecord.vue";
import employeeManage from "../views/employeeManage.vue";
import logManage from "../views/logManage.vue";

import accountManage from "@/views/accountManage.vue";
import readingCountDailyReport from "@/components/report/readingCountDailyReport.vue";
import readingCountWeeklyReport from "@/components/report/readingCountWeeklyReport.vue";
import readingCountMonthlyReport from "@/components/report/readingCountMonthlyReport.vue";
import readingCountYearlyReport from "@/components/report/readingCountYearlyReport.vue";
import roleManage from "@/views/roleManage.vue";
import { useWarningStore } from "@/store/warningStore.js";
import accountsReport from "@/components/report/accountsReport.vue";
import userRecordDetail from "@/components/userManage/userRecordDetail.vue";

// 命令日志 + 异常数据
import commandLog from "../views/commandLog.vue";
import errorReportRecord from "../views/errorReportRecord.vue";
import historyDataManage from "@/views/historyDataManage.vue";
import deviceManage from "@/views/deviceManage.vue";
// 下线：扣费明细表（不要随便删除，随时可能启用）
// import billDetailReport from "@/components/report/billDetailReport.vue";
import abnormalChargeReport from "@/components/report/abnormalChargeReport.vue";
import twoFeeMonthlyReport from "@/views/twoFeeMonthlyReport.vue";
import twoFeeMonthlyRegionReport from "@/components/report/twoFeeMonthlyRegionReport.vue";
import quickMeterReport from "@/views/quickMeterReport.vue";
import rechargeDetailReport from "@/components/report/rechargeDetailReport.vue";
import reviewMeterReport from "@/views/reviewMeterReport.vue";
import regionMeterReport from "@/views/regionMeterReport.vue";
import log from "@/views/log.vue";
import operateLog from "@/components/logManage/operateLog.vue";
import loginLog from "@/components/logManage/loginLog.vue";
import meterReadingReport from "@/views/meterReadingReport.vue";
import meterBookReport from "@/views/meterBookReport.vue";
import codeBookSort from "@/views/codeBookSort/index.vue";
import monthRecoveryReport from "@/views/monthRecoveryReport.vue";
import monthSummaryReport from "@/views/monthSummaryReport.vue";
import monthBaseUserReport from "@/views/monthBaseUserReport.vue";

// 蓝牙卡表（35D2）模块页面
import btMeterManage from "@/views/btMeterManage.vue";
import btWriteTaskManage from "@/views/btWriteTaskManage.vue";
import btReceiptManage from "@/views/btReceiptManage.vue";
import btReadTaskManage from "@/views/btReadTaskManage.vue";
import rechargeRecordReport from "@/components/report/rechargeRecordReport.vue";
import userWaterReport from "@/components/report/userWaterReport.vue";

const routes = [
  { path: "/map-prototype", redirect: "/map" },
  {
    path: "/",
    name: "home",
    component: home,
    redirect: "/homePage",
    children: [
      {
        path: "/map-devices",
        name: "mapDevices",
        redirect: "/map",
      },
      {
        path: "/map-readonly",
        redirect: "/map",
      },
      {
        path: "/homePage",
        name: "homePage",
        component: homePage,
      },
      {
        path: "/map",
        name: "map",
        component: () => import("../views/mapDevices.vue"),
        meta: { mapDevices: true },
      },
      {
        path: "/field",
        name: "field",
        component: field,
      },
      {
        path: "/accountManage",
        name: "accountManage",
        component: accountManage,
      },
      {
        path: "/userManage",
        name: "userManage",
        component: userManage,
      },

      {
        path: "/userRecordDetail",
        name: "userRecordDetail",
        component: userRecordDetail,
      },
      {
        path: "/meterReading",
        name: "meterReading",
        redirect: "/meterReading/quickMeterReport",
        children: [
          {
            path: "quickMeterReport",
            name: "quickMeterReport",
            component: quickMeterReport,
          },
          {
            path: "reviewMeterReport",
            name: "reviewMeterReport",
            component: reviewMeterReport,
          },
          {
            path: "regionMeterReport",
            name: "regionMeterReport",
            component: regionMeterReport,
          },
          {
            path: "meterReadingReport",
            name: "meterReadingReport",
            component: meterReadingReport,
          },
          {
            path: "meterBookReport",
            name: "meterBookReport",
            component: meterBookReport,
          },
          {
            path: "codeBookSort",
            name: "codeBookSort",
            component: codeBookSort,
          },
          {
            path: "twoFeeMonthlyReport",
            name: "twoFeeMonthlyReport",
            component: twoFeeMonthlyReport,
          },
          {
            path: "twoFeeMonthlyRegionReport",
            name: "twoFeeMonthlyRegionReport",
            component: twoFeeMonthlyRegionReport,
          },
          {
            path: "monthBaseUserReport",
            name: "monthBaseUserReport",
            component: monthBaseUserReport,
          }
        ]
      },
      {
        path: "/btMeter",
        name: "btMeter",
        redirect: "/btMeter/manage",
        meta: { title: "蓝牙卡表" },
        children: [
          {
            path: "manage",
            name: "btMeterManage",
            component: btMeterManage,
            meta: { title: "档案管理" },
          },
          {
            path: "task",
            name: "btWriteTaskManage",
            component: btWriteTaskManage,
            meta: { title: "写表任务" },
          },
          {
            path: "receipt",
            name: "btReceiptManage",
            component: btReceiptManage,
            meta: { title: "表端回执" },
          },
          {
            path: "readTask",
            name: "btReadTaskManage",
            component: btReadTaskManage,
            meta: { title: "抄表任务" },
          },
        ],
      },
      {
        path: "/priceManage",
        name: "priceManage",
        component: priceManage,
      },
      {
        path: "/invoiceManage",
        name: "invoiceManage",
        component: invoiceManage,
      },
      {
        path: "/report",
        name: "report",
        component: report,
        children: [
          {
            path: "dailyReport",
            name: "dailyReport",
            component: dailyReport,
          },
          {
            path: "weeklyReport",
            name: "weeklyReport",
            component: weeklyReport,
          },
          {
            path: "monthlyReport",
            name: "monthlyReport",
            component: monthlyReport,
          },
          {
            path: "yearlyReport",
            name: "yearlyReport",
            component: yearlyReport,
          },
          {
            path: "accountsReport",
            name: "accountsReport",
            component: accountsReport,
          },
          {
            path: "readingCountDailyReport",
            name: "readingCountDailyReport",
            component: readingCountDailyReport,
          },
          {
            path: "readingCountWeeklyReport",
            name: "readingCountWeeklyReport",
            component: readingCountWeeklyReport,
          },
          {
            path: "readingCountMonthlyReport",
            name: "readingCountMonthlyReport",
            component: readingCountMonthlyReport,
          },
          {
            path: "readingCountYearlyReport",
            name: "readingCountYearlyReport",
            component: readingCountYearlyReport,
          },
          {
            path: "monthRecoveryReport",
            name: "monthRecoveryReport",
            component: monthRecoveryReport,
          },
          {
            path: "monthSummaryReport",
            name: "monthSummaryReport",
            component: monthSummaryReport,
          },
          {
            path: "rechargeDetailReport",
            name: "rechargeDetailReport",
            component: rechargeDetailReport,
          },
          // 下线：扣费明细表（不要随便删除，随时可能启用）
          // {
          //   path: "billDetailReport",
          //   name: "billDetailReport",
          //   component: billDetailReport,
          // },
          {
            path: "abnormalChargeReport",
            name: "abnormalChargeReport",
            component: abnormalChargeReport,
          },
          {
            path: "rechargeRecordReport",
            name: "rechargeRecordReport",
            component: rechargeRecordReport,
          },
          {
            path: "userWaterReport",
            name: "userWaterReport",
            component: userWaterReport,
          },
        ],
      },
      {
        path: "/reportManage",
        name: "reportManage",
        component: reportManage,
        children: [
          {
            path: "smsConfiguration",
            name: "smsConfiguration",
            component: smsConfiguration,
          },
          {
            path: "smsRecord",
            name: "smsRecord",
            component: smsRecord,
          },
        ],
      },
      {
        path: "/employeeManage",
        name: "employeeManage",
        component: employeeManage,
      },
      {
        path: "/roleManage",
        name: "roleManage",
        component: roleManage,
      },
      {
        path: "/operateLog",
        name: "operateLog",
        component: operateLog,
      },
      {
        path: "/loginLog",
        name: "loginLog",
        component: loginLog,
      },
      {
        path: "/commandLog",
        name: "commandLog",
        component: commandLog,
      },
      {
        path: "/errorReportRecord",
        name: "errorReportRecord",
        // 保留旧地址及用户详情返回时携带的筛选条件。
        redirect: (to) => ({
          name: to.query.recordType === "usage" ? "errorReportUsage" : "errorReportReading",
          query: to.query,
        }),
        children: [
          {
            path: "reading",
            name: "errorReportReading",
            component: errorReportRecord,
            meta: { recordType: "report" },
          },
          {
            path: "usage",
            name: "errorReportUsage",
            component: errorReportRecord,
            meta: { recordType: "usage" },
          },
        ],
      },
      {
        path: "/warningManage",
        name: "warningManage",
        component: warningManage,
      },
      {
        path: "/historyDataManage",
        name: "historyDataManage",
        component: historyDataManage,
      },
      {
        path: "/field3",
        name: "field3",
        component: field3,
      },
      {
        path: "/deviceManage",
        name: "deviceManage",
        component: deviceManage,
      },
    ],
  },
  {
    path: "/login",
    name: "login",
    component: login,
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

router.beforeEach((to, from, next) => {
  const warningStore = useWarningStore();
  // 检查是否从首页跳转到警告页面
  if (from.name === "homePage" && to.name === "warningManage") {
    // 从首页跳转到警告页面，设置 isFromHomeClick 为 true
    warningStore.setIsFromHomeClick(true);
  } else {
    // 其他情况设置为 false
    warningStore.setIsFromHomeClick(false);
  }

  // 检查用户登录状态
  if (to.name !== "login") {
    if (!sessionStorage.getItem("userData")) {
      next({ path: "login" });
      return;
    }
  }
  next();
});

export default router;
