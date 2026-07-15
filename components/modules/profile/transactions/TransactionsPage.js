import { useRouter } from "next/router";
import styles from "./TransactionsPage.module.css";

const transactions = [
  {
    id: 1,
    orderNumber: "۱۲۰۵۴۹۰۳۲",
    type: "ثبت نام در تور گردشگری",
    amount: "۱۲,۰۰۰,۰۰۰",
    date: "۱۴۰۲/۱۰/۱۲",
    time: "۱۴:۳۴",
  },
  {
    id: 2,
    orderNumber: "۱۲۰۵۴۹۰۳۲",
    type: "ثبت نام در تور گردشگری",
    amount: "۱۲,۰۰۰,۰۰۰",
    date: "۱۴۰۲/۱۰/۱۲",
    time: "۱۴:۳۴",
  },
  {
    id: 3,
    orderNumber: "۱۲۰۵۴۹۰۳۲",
    type: "ثبت نام در تور گردشگری",
    amount: "۱۲,۰۰۰,۰۰۰",
    date: "۱۴۰۲/۰۱/۱۲",
    time: "۱۴:۳۴",
  },
  {
    id: 4,
    orderNumber: "۱۲۰۵۴۹۰۳۲",
    type: "ثبت نام در تور گردشگری",
    amount: "۱۲,۰۰۰,۰۰۰",
    date: "۱۴۰۲/۰۱/۱۲",
    time: "۱۳:۳۴",
  },
];

function TransactionsPage() {
  const router = useRouter();

  return (
    <div className={styles.container}>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>تاریخ و ساعت</th>
              <th>مبلغ (تومان)</th>
              <th>نوع تراکنش</th>
              <th>شماره سفارش</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((item) => (
              <tr key={item.id}>
                <td>
                  {item.date} - {item.time}
                </td>
                <td className={styles.amount}>{item.amount}</td>
                <td>{item.type}</td>
                <td>{item.orderNumber}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {transactions.length === 0 && (
        <div className={styles.empty}>
          <p>هیچ تراکنشی یافت نشد.</p>
        </div>
      )}
    </div>
  );
}

export default TransactionsPage;
