"use client";
export default function Home() {
  return (
    <main className="main-container">
      <h2 style={{
        textAlign: "center",
        fontSize: "20px",
        // fontWeight: "700",
        color: "#0d6efd",
        marginTop: "20px",
        marginBottom: "20px", 
        textShadow: "1px 1px 2px rgba(0,0,0,0.2)"
      }}>دانلود اپلیکیشن Pakhsha Visitor</h2>
      <br />
      <a
        id="downlowdedLink"
        href="/com.ultradatagroup.udplusApp.apk"
        download
        style={{
          display: "inline-block",
          margin: "16px 0",
          fontSize: "18px",
          color: "#fff",
          backgroundColor: "#0d6efd",
          padding: "10px 20px",
          borderRadius: "8px",
          textDecoration: "none",
          fontWeight: "bold",
          transition: "background-color 0.3s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#084298")}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#0d6efd")}
      >
        دانلود فایل APK
      </a>
      <br /><br />
      <p>
        <span style={{ color: "green" }}>1.</span> لطفا ابتدا گزینه <a href="/com.ultradatagroup.udplusApp.apk" style={{ color: "green" }}> دانلود فایل APK</a> را کلیک کنید تا دانلود اپلیکیشن آغاز شود.
      </p>
      <br />

      <p>
        <span style={{ color: "green" }}>2.</span> سپس گزینه ویزیتور را انتخاب کنید
      </p>
      <br />

      <p>
        <span style={{ color: "green" }}>3.</span> در صفحه وارد کردن کد فعالسازی لطفا از صفحه اسکرین شات بگیرید و در پیام رسان سروش برای آقای کاویان<span style={{ color: "green" }}> واحد IT</span> ارسال نمایید
      </p>
      <br />

      <p style={{ lineHeight: "2.4", textAlign: "right" }}>
        <span style={{ color: "green" }}>4.</span> لطفا در پیام یادشده در سروش حتما اطلاعات زیر را ارسال نمایید:
        <br />
        <span style={{ color: "#dc3545" }}>4.1:</span>   نام و نام خانوادگی
        <br />
        <span style={{ color: "#dc3545" }}>4.2:</span>  نام مرکز پخش که شامل <span>سارین مهر</span>،<span>آدان</span>پارس حیات<span>سارین مهر غرب</span> می باشد
        <br />
        <span style={{ color: "#dc3545" }}>4.3:</span> اگر در مرکز پخش پارس حیات هستید، لطفا حتما از واژه پارس حیات استفاده کنید<span style={{ color: "red", marginRight: "5px" }}>نه آدان</span>

      </p>
      <br />

      <p>
        <span style={{ color: "green" }}>5.</span> کد فعالسازی که باید در صفحه یاد شده وارد نمایید به همراه شناسه کاربری و رمز عبور که در صفحه ی بعدی از شما خواسته میشود از طریق همین پیام رسمی در پیام رسان سروش برای شما ارسال میشود
      </p>
    </main>
  );
}
