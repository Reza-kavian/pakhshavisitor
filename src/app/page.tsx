import Link from "next/link";
import "@/styles/HomeCss.css";

export default function Home() {
  return (
    <div style={{ display: "flex", flexFlow: "column", direction: "rtl" }}>
      <div
        id="SubprogramsCont"
        style={{
          display: "flex",
          flexFlow: "row",
          flexWrap: "wrap",
          justifyContent: "space-between",
        }}
      >
        <div
          id="Subprograms-1"
          className="Subprograms"
          style={{
            display: "flex",
            flexFlow: "row",
          }}
        >
          <Link
            className="vorsab"
            href="/ultragroupud"
            style={{
              width: "100%",
              display: "flex",
              flexFlow: "row", 
              padding: "15px",
              outline: "none",
              alignItems: "center",
              border: "1px solid #E7E7E7",
              boxShadow: "#D7D6D6 0px 0px 2px 0px",
              borderRadius: "25px",
              backgroundColor: "white",
              overflow: "hidden",
            }}
          >
            <div
              className="imgAndTextInSubprograms"
              style={{ display: "flex" }}
            >
              <div
                className="roundedPillsCont"
                style={{
                  display: "flex",
                  flexFlow: "column",
                  width: "fit-content",
                }}
              >
                <div
                  className="rounded-pill"
                  style={{
                    display: "flex",
                    flexFlow: "column",
                    justifyContent: 'center',
                    border: "1px solid #E7E7E7",
                    padding: "10px",
                    borderRadius: "50%",
                    overflow: 'hidden',
                    width: 'fit-content',
                    minHeight: '85.6px'
                  }}
                >
                  <img
                    style={{ width: "64px" }}
                    src="/images/logoes/udPlus.png"
                    alt="فراروند داده ها"
                  />
                </div>
              </div>
              <div
                className="subSysTextCont"
                style={{
                  display: "flex",
                  flexFlow: "column",
                }}
              >
                <div
                  style={{
                    flex: "0 0 auto",
                    display: "flex",
                    flexFlow: "row",
                    marginBottom: "7px"
                  }}
                >
                  <span className="titleStyle">فراروند داده&zwnj;ها</span>
                </div>
                <div
                  style={{ flexFlow: "row", fontSize: "75%" }}
                  className="decsInSubprograms"
                >
                  <div style={{ display: "flex", flexFlow: "row" }}>
                    <span className="valueStyle">
                      لینک دانلود اپلیکیشن تبلت udPlus
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="leftArrowInSubprograms"
              style={{ flexFlow: "row" }}
            >
              <img
                style={{ width: "20px" }}
                src="https://img.tochikala.com/tochikala/left-arrow-03.svg"
                alt="بزن بریم"
              />
            </div>
          </Link>
        </div>

        <div
          id="Subprograms-2"
          className="Subprograms"
          style={{
            display:"none", // "flex",  //zare_nk_041114_updated(felan flex to none)
            flexFlow: "row",
          }}
        >
          <Link
            className="vorsab"
            href="https://sarin-loc.sadradata.ir/"
            style={{
              width: "100%",
              display: "flex",
              flexFlow: "row", 
              padding: "15px",
              outline: "none",
              alignItems: "center",
              border: "1px solid #E7E7E7",
              boxShadow: "#D7D6D6 0px 0px 2px 0px",
              borderRadius: "25px",
              backgroundColor: "white",
              overflow: "hidden",
            }}
          >
            <div
              className="imgAndTextInSubprograms"
              style={{ display: "flex" }}
            >
              <div
                className="roundedPillsCont"
                style={{
                  display: "flex",
                  flexFlow: "column",
                  width: "fit-content",
                }}
              >
                <div
                  className="rounded-pill"
                  style={{
                    display: "flex",
                    flexFlow: "column",
                    justifyContent: 'center',
                    border: "1px solid #E7E7E7",
                    padding: "10px",
                    borderRadius: "50%",
                    overflow: 'hidden',
                    width: 'fit-content',
                    minHeight: '85.6px'
                  }}
                >
                  <img
                    style={{ width: "64px" }}
                    src="/images/logoes/sadra.png"
                    alt="هایپر&zwnj;کرفو"
                  />
                </div>
              </div>
              <div
                className="subSysTextCont"
                style={{
                  display: "flex",
                  flexFlow: "column",
                }}
              >
                <div
                  style={{
                    flex: "0 0 auto",
                    display: "flex",
                    flexFlow: "row",
                    marginBottom: "7px"
                  }}
                >
                  <span className="titleStyle"> وب&zwnj;اپلیکیشن صدرا&zwnj;لوکیشن</span>
                </div>
                <div
                  style={{ flexFlow: "row", fontSize: "75%" }}
                  className="decsInSubprograms"
                >
                  <div style={{ display: "flex", flexFlow: "row" }}>
                    <span className="valueStyle">
                      بررسی وضعیت برخط&zwnj;بودن پرسنل بهمراه گزارشات جامع
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="leftArrowInSubprograms"
              style={{ flexFlow: "row" }}
            >
              <img
                style={{ width: "20px" }}
                src="https://img.tochikala.com/tochikala/left-arrow-03.svg"
                alt="بزن بریم"
              />
            </div>
          </Link>
        </div>

        <div
          id="Subprograms-3"
          className="Subprograms"
          style={{
            display:"none", // "flex",  //zare_nk_041114_updated(felan flex to none)
            flexFlow: "row",
          }}
        >
          <Link
            className="vorsab"
            href="http://81.12.5.140:9876/Map"
            style={{
              width: "100%",
              display: "flex",
              flexFlow: "row", 
              padding: "15px",
              outline: "none",
              alignItems: "center",
              border: "1px solid #E7E7E7",
              boxShadow: "#D7D6D6 0px 0px 2px 0px",
              borderRadius: "25px",
              backgroundColor: "white",
              overflow: "hidden",
            }}
          >
            <div
              className="imgAndTextInSubprograms"
              style={{ display: "flex" }}
            >
              <div
                className="roundedPillsCont"
                style={{
                  display: "flex",
                  flexFlow: "column",
                  width: "fit-content",
                }}
              >
                <div
                  className="rounded-pill"
                  style={{
                    display: "flex",
                    flexFlow: "column",
                    justifyContent: 'center',
                    border: "1px solid #E7E7E7",
                    padding: "10px",
                    borderRadius: "50%",
                    overflow: 'hidden',
                    width: 'fit-content',
                    minHeight: '85.6px'
                  }}
                >
                  <img
                    style={{ width: "64px" }}
                    src="/images/logoes/udPlus.png"
                    alt="نقشه فرارونده داده&zwnj;ها"
                  />
                </div>
              </div>
              <div
                className="subSysTextCont"
                style={{
                  display: "flex",
                  flexFlow: "column",
                }}
              >
                <div
                  style={{
                    flex: "0 0 auto",
                    display: "flex",
                    flexFlow: "row",
                    marginBottom: "7px"
                  }}
                >
                  <span className="titleStyle">وب&zwnj;اپلیکیشن نقشه فراروند داده&zwnj;ها</span>
                </div>
                <div
                  style={{ flexFlow: "row", fontSize: "75%" }}
                  className="decsInSubprograms"
                >
                  <div style={{ display: "flex", flexFlow: "row" }}>
                    <span className="valueStyle">
                      مدیریت موقعیت یابی پرسنل و مشتریان و مسیربندی بهمراه گزارشات جامع
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="leftArrowInSubprograms"
              style={{ flexFlow: "row" }}
            >
              <img
                style={{ width: "20px" }}
                src="https://img.tochikala.com/tochikala/left-arrow-03.svg"
                alt="بزن بریم"
              />
            </div>
          </Link>
        </div>

        <div
          id="Subprograms-4"
          className="Subprograms"
          style={{
            display:"none", // "flex",  //zare_nk_041114_updated(felan flex to none)
            flexFlow: "row",
          }}
        >
          <Link
            className="vorsab"
            href="https://otm.sarinmehr.com/User"
            style={{
              width: "100%",
              display: "flex",
              flexFlow: "row", 
              padding: "15px",
              outline: "none",
              alignItems: "center",
              border: "1px solid #E7E7E7",
              boxShadow: "#D7D6D6 0px 0px 2px 0px",
              borderRadius: "25px",
              backgroundColor: "white",
              overflow: "hidden",
            }}
          >
            <div
              className="imgAndTextInSubprograms"
              style={{ display: "flex" }}
            >
              <div
                className="roundedPillsCont"
                style={{
                  display: "flex",
                  flexFlow: "column",
                  width: "fit-content",
                }}
              >
                <div
                  className="rounded-pill"
                  style={{
                    display: "flex",
                    flexFlow: "column",
                    justifyContent: 'center',
                    border: "1px solid #E7E7E7",
                    padding: "10px",
                    borderRadius: "50%",
                    overflow: 'hidden',
                    width: 'fit-content',
                    minHeight: '85.6px'
                  }}  
                >
                  <img
                    style={{ width: "64px" }}
                    src="/images/logoes/logo-sarin.png"
                    alt="اتوماسیون اداری"
                  />
                </div>
              </div>
              <div
                className="subSysTextCont"
                style={{
                  display: "flex",
                  flexFlow: "column",
                }}
              >
                <div
                  style={{
                    flex: "0 0 auto",
                    display: "flex",
                    flexFlow: "row",
                    marginBottom: "7px"
                  }}
                >
                  <span className="titleStyle">اتوماسیون اداری</span>
                </div>
                <div
                  style={{ flexFlow: "row", fontSize: "75%" }}
                  className="decsInSubprograms"
                >
                  <div style={{ display: "flex", flexFlow: "row" }}>
                    <span className="valueStyle">
                     ارسال نامه، مدیریت کارتابل و گزارشات نموداری
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="leftArrowInSubprograms"
              style={{ flexFlow: "row" }}
            >
              <img
                style={{ width: "20px" }}
                src="https://img.tochikala.com/tochikala/left-arrow-03.svg"
                alt="بزن بریم"
              />
            </div>
          </Link>
        </div>

        <div
          id="Subprograms-5"
          className="Subprograms"
          style={{
            display:"none", // "flex",  //zare_nk_041114_updated(felan flex to none)
            flexFlow: "row",
          }}
        >
          <Link
            className="vorsab"
            href="https://sarinmehr.com/"
            style={{
              width: "100%",
              display: "flex",
              flexFlow: "row", 
              padding: "15px",
              outline: "none",
              alignItems: "center",
              border: "1px solid #E7E7E7",
              boxShadow: "#D7D6D6 0px 0px 2px 0px",
              borderRadius: "25px",
              backgroundColor: "white",
              overflow: "hidden",
            }}
          >
            <div
              className="imgAndTextInSubprograms"
              style={{ display: "flex" }}
            >
              <div
                className="roundedPillsCont"
                style={{
                  display: "flex",
                  flexFlow: "column",
                  width: "fit-content",
                }}
              >
                <div
                  className="rounded-pill"
                  style={{
                    display: "flex",
                    flexFlow: "column",
                    justifyContent: 'center',
                    border: "1px solid #E7E7E7",
                    padding: "10px",
                    borderRadius: "50%",
                    overflow: 'hidden',
                    width: 'fit-content',
                    minHeight: '85.6px'
                  }}
                >
                  <img
                    style={{ width: "64px" }}
                     src="/images/logoes/logo-sarin.png"
                    alt="شرکت سارین مهر&zwnj;پارسیا"
                  />
                </div>
              </div>
              <div
                className="subSysTextCont"
                style={{
                  display: "flex",
                  flexFlow: "column",
                }}
              >
                <div
                  style={{
                    flex: "0 0 auto",
                    display: "flex",
                    flexFlow: "row",
                    marginBottom: "7px"
                  }}
                >
                  <span className="titleStyle">شرکت سارین مهر&zwnj;پارسیا</span>
                </div>
                <div
                  style={{ flexFlow: "row", fontSize: "75%" }}
                  className="decsInSubprograms"
                >
                  <div style={{ display: "flex", flexFlow: "row" }}>
                    <span className="valueStyle">
                     معرفی شرکت، اخبار، فرم استخدام و ...
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="leftArrowInSubprograms"
              style={{ flexFlow: "row" }}
            >
              <img
                style={{ width: "20px" }}
                src="https://img.tochikala.com/tochikala/left-arrow-03.svg"
                alt="بزن بریم"
              />
            </div>
          </Link>
        </div>

        <div
          id="Subprograms-temp-1"
          className="Subprograms"
          style={{ display: "flex", flexFlow: "row", border: "none" }}
        ></div>
        <div
          id="Subprograms-temp-2"
          className="Subprograms"
          style={{ display: "flex", flexFlow: "row", border: "none" }}
        ></div>
        <div
          id="Subprograms-temp-3"
          className="Subprograms"
          style={{ display: "flex", flexFlow: "row", border: "none" }}
        ></div>
        <div
          id="Subprograms-temp-4"
          className="Subprograms"
          style={{ display: "flex", flexFlow: "row", border: "none" }}
        ></div>
      </div>
    </div>
  );
}
