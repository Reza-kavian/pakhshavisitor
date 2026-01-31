////zare_nk_041021_okk
"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";

import Styles from "@/styles/components/LogoutButton.module.css";

export default function LogoutButton() {
  ////zare_nk_041104_commented_st
  // const [isLogout, setIsLogout] = useState<boolean | null>(null);
  // const router = useRouter();
  // const pathname = usePathname();

  // function getCookie(name: any) {
  //   const value = `; ${document.cookie}`; // برای اطمینان از یافتن کوکی‌ها
  //   const parts = value.split(`; ${name}=`); // تفکیک کوکی‌ها
  //   if (parts.length === 2) {
  //     return parts.pop()?.split(";").shift() ?? null;
  //   }
  //   return null; //اگر کوکی پیدا نشد
  // }

  // useEffect(() => {
  //   const asyncFunctionInUseEffect = async () => {
  //     const token = getCookie("token");
  //     if (token != null) {
  //       try {
  //         const response = await fetch("/api/auth/verifyToken", {
  //           method: "POST",
  //           headers: { "Content-Type": "application/json" },
  //           body: JSON.stringify({ token }), // ارسال توکن به سرور
  //         });

  //         const data = await response.json();
  //         if (response.ok) {
  //           setIsLogout(false);
  //         } else {
  //           // document.getElementById("idUSer")!.innerText = data.errorMessage;
  //           setIsLogout(true);
  //           // router.push(pathname);  //zare_nk_+041013_commented(in khat bi mani bood va comment shod,chon redirect be hamin safhe ast va rerendere alaki hast!)
  //         }
  //       } catch (error) {
  //         // setIsLogout(true);  //zare_nk_040529_added(felan comment kardam ta age vaghean beja va karbordi bood lahaz beshe)
  //         console.log("❌ خطااااااااااااااااااای JWT:", error);
  //       }
  //     } else {
  //       // document.getElementById("idUSer").innerText = "offlinim";
  //       setIsLogout(true);
  //     }
  //   };
  //   asyncFunctionInUseEffect(); // اجرای تابع async داخل useEffect
  // });

  // function forlogout() {
  //   document.cookie = `token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC`;  //dastoore 134
  //   setIsLogout(true);
  // } 

  // function forlogin() {
  //   // router.replace("/login");  //zare_nk_040328_commented
  //   location.href = "/login"; //zare_nk_040328_added
  // }
  ////zare_nk_041104_commented_end 

  ////zare_nk_041104_added_st 
  function testBottonClicked() { 
       alert('ahello');
  }
  ////zare_nk_041104_added_end 

  return (
    <>
      {/* zare_nk_041104_added_st */}
      <>
        <button
          className={Styles.loginOutBtn}
          id="forlogoutBtnInHeader"
          onClick={testBottonClicked}
          style={{visibility:"hidden"}}  //zare_nk_041104_addted()
        >
          دکمه تستی
        </button>
      </>
      {/* zare_nk_041104_added_end */}

      {/* zare_nk_041104_commented_st */}
      {/* {isLogout == true ? (
        <>
          <button
            className={Styles.loginOutBtn}
            id="forlogoutBtnInHeader"
            onClick={forlogin}
          >
            logint
          </button>
         </>
      ) : (
        <>
          <button
            className="loginOutBtn"
            id="forlogoutBtnInHeader"
            onClick={forlogout}
          >
            logout
          </button>
        </>
      )} */}
      {/* zare_nk_041104_commented_end */}
    </>
  );
}
