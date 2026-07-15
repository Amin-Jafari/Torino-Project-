import * as React from "react";

const Transaction = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    fill="none"
    viewBox="0 0 20 20"
    {...props}
  >
    <path
      fill="currentColor" 
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M18.333 12.5a5.83 5.83 0 0 1-5.833 5.833l.875-1.458M1.667 7.5A5.83 5.83 0 0 1 7.5 1.667l-.875 1.458"
    ></path>
    <path
      fill="currentColor" 
      stroke="currentColor"
      d="M11.85 2.167h4.633c.747 0 1.011.104 1.13.221.116.116.22.375.22 1.112v.008H10.5V3.5c0-.737.104-.996.22-1.112.119-.117.384-.221 1.13-.221ZM17.833 5.342v1.575c0 .737-.104.995-.22 1.111-.119.117-.383.222-1.13.222H11.85c-.746 0-1.011-.105-1.13-.222-.116-.116-.22-.375-.22-1.111V5.342zM3.517 11.75H8.15c.747 0 1.011.105 1.13.222.116.115.22.374.22 1.111v.009H2.167v-.009c0-.736.104-.995.22-1.111.119-.117.384-.222 1.13-.222Z"
    ></path>
    <path
           fill="currentColor" 

      d="M2.084 14.425a.413.413 0 0 0-.417.417V16.5c0 1.467.367 1.833 1.85 1.833H8.15c1.484 0 1.85-.366 1.85-1.833v-1.658a.413.413 0 0 0-.416-.417z"
    ></path>
  </svg>
);

export default Transaction;
