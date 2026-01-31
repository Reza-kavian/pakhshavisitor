"use client";

// import Image from "next/image"; //zare_nk_041104_nokteh(baraye tasavire tooye poosheye public behtare az tage img estefadeh kard va Image
// ra import nakard,darvaghe in pishnahade nextJs hast,vagarnah error migirim(faghat file haye tooye /src ra mitavan import kard mesle tasavire tooye /src/assets))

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

      <div className="linkCont" style={{ width: '100%', display: 'flex', padding: '20px 0px' }}>
        {/* zare_nk_041105_nokteh(addresse mostaghime downloade app sdar moroorgar: http://localhost:3000/com.ultradatagroup.udplusApp.apk ya age masalan enteshar dadim: https://dl.sarinmehr.com/com.ultradatagroup.udplusApp.apk) */}
        <a
          id="apkLink"
          href="/com.ultradatagroup.udplusApp.apk"
          download
          style={{
            display: "inline-block",
            // margin: "16px 0",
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

        <a
          id="guidLink"
          href="/tutorial.pdf"
          download
          style={{
            display: "inline-block",
            // margin: "16px 0",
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
          دانلود فایل راهنما
        </a>

      </div>

      <br />


      {/* zare_nk_041111_added_st */}
      {/* <div className="imagCont" style={{ width: '100%', display: 'flex', paddingBottom: '10px' }}>
        <img alt="انتخاب زیرسیستم" src="/images/udplusAppTutorial-1.png" style={{ width: '800px', maxWidth: '100%' }} />
      </div> */}

      <div className="imagCont" style={{ width: '800px', maxWidth: '100%', display: 'flex', paddingBottom: '10px',
        justifySelf:'center', position: 'relative' }}>
        <img
          alt="انتخاب زیرسیستم" src="/images/udplusAppTutorial-1.png"
          style={{ width: '100%', display: "block" }}
        />
        <a
          href="https://dl.sarinmehr.com/com.ultradatagroup.udplusApp.apk"
          style={{
            position: "absolute",
            left: '29.5%', top: '17.6%', width: '40.85%', height: '9.2%',
            cursor: "pointer",
            // border: '1px dashed red',
            borderRadius: 'clamp(20px, 5vw, 40px)'
          }}
          aria-label="Computer"
        />
      </div>

      <div className="imagCont" style={{ width: '100%', display: 'flex', paddingBottom: '10px' }}>
        <img alt="کد فعالسازی" src="/images/udplusAppTutorial-2.png" style={{ width: '800px', maxWidth: '100%' }} />
      </div>

      <div className="imagCont" style={{ width: '100%', display: 'flex', paddingBottom: '10px' }}>
        <img alt="شناسه کاربری و رمز عبور" src="/images/udplusAppTutorial-3.png" style={{ width: '800px', maxWidth: '100%' }} />
      </div>
      {/* zare_nk_041111_added_end */}


      {
      /*<p>
        <span style={{ color: "green" }}>1.</span> لطفا ابتدا گزینه <a href="/com.ultradatagroup.udplusApp.apk" style={{ color: "#0275d8", textDecoration:'none' }}> دانلود فایل APK</a> را کلیک کنید تا دانلود اپلیکیشن آغاز شود.
      </p>
      <br />

      <p> 
        <span style={{ color: "green" }}>2.</span> پس از اجرای برنامه در صفحه زیر بسته به کاربرد شغلی یکی از گزینه های مورد نظر را انتخاب کنید
      </p>

      <div className="imagCont" style={{ width: '100%', display: 'flex', padding: '20px 0px' }}> 
        <img alt="انتخاب زیرسیستم" src="/images/susSystem.jpeg" style={{ width: '300px', maxWidth: '100%' }} />
      </div> 

      <br />
      <p style={{ marginRight: '20px' }}>
        بعنوان مثال جهت ویزیتور، گزینه ویزیتور و جهت مامورپخش و راننده گزینه ی وصول را انتخاب نمایید
      </p>
      <br />

      <p style={{ marginRight: '20px' }}>
        <span style={{ color: 'green' }}>نکته: </span> گزینه های <span style={{ color: "#dc3545" }}>موزع</span> و <span style={{ color: "#dc3545" }}>انبار</span> فعلا کاربرد ندارند
      </p>
      <br />

      <p>
        <span style={{ color: "green" }}>3.</span> در صفحه وارد کردن کد فعالسازی لطفا از صفحه اسکرین شات بگیرید و در پیام رسان سروش به شماره ی <a href="tel:09303036013" style={{ textDecoration: 'none', color: "#dc3545" }}>09351091287</a> <span style={{ color: "green" }}> واحد IT</span> ارسال نمایید
      </p>

      <div className="imagCont" style={{ width: '100%', display: 'flex', padding: '20px 0px' }}> 
        <img alt="کد فعالسازی" src="/images/active_code.jpg" style={{ width: '300px', maxWidth: '100%' }} />
      </div>
      <p style={{ lineHeight: "2.4", textAlign: "right" }}>
        <span style={{ color: "green" }}>4.</span> لطفا در پیام یادشده در سروش حتما اطلاعات زیر را ارسال نمایید:
        <br />
        <span style={{ color: "#dc3545" }}>4.1:</span>   نام و نام خانوادگی
        <br />
        <span style={{ color: "#dc3545" }}>4.2:</span>  نام مرکز پخش که شامل <span style={{ color: "green" }}>سارین مهر</span>،<span style={{ color: "green", marginRight: '5px' }}>آدان</span>،<span style={{ color: "green", marginRight: '5px' }}>پارس حیات</span>،<span style={{ color: "green", marginRight: '5px' }}>سارین مهر غرب</span> می باشد
        <br />
        <span style={{ color: "#dc3545" }}>4.3:</span> اگر در مرکز پخش پارس حیات هستید، لطفا حتما از واژه پارس حیات استفاده کنید<span style={{ color: "red", marginRight: "5px" }}>نه آدان</span>
      </p>
      <br />
      <p>
        <span style={{ color: "green" }}>5.</span> کد فعالسازی که باید در صفحه یاد شده وارد نمایید به همراه شناسه کاربری و رمز عبور که در صفحه ی بعدی از شما خواسته میشود از طریق همین پیام رسمی در پیام رسان سروش برای شما ارسال میشود
      </p>
      <div className="imagCont" style={{ width: '100%', display: 'flex', paddingTop: '20px' }}> 
        <img alt="شناسه کاربری و رمز عبور" src="/images/user_pass.jpg" style={{ width: '300px', maxWidth: '100%' }} />
      </div> */}

    </main>
  );
}
