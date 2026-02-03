// import "./globals.css";
import "@/styles/globals.css";
// import "../styles/globals.css";

// import "bootstrap/dist/css/bootstrap.min.css";
import "../../vendor/bootstrap/dist/css/bootstrap.min.css";
// import "@/vendor/bootstrap/dist/js/bootstrap.bundle.min.js";  //zare_nk_041102_commented(chon bootstrap.bundle.min.js haviye 
// document. ... va window. ... hast ke codehaye samte client hast va samte server vojood nadareh. pas az UseEffect estefadeh 
// mikonim ta bad az rendere safhe va dar moroorgar yani samte client ejra beshe(baraye kholasenevisi az componente comakiye 
// BootstrapClient estefadeh kardim ke useEffect ro dakhelesh dareh))

////zare_nk_041104_added_st
// import { headers } from "next/headers"; //zare_nk_041104_added(olgu)
// import "@fortawesome/fontawesome-free/css/all.min.css";//zare_nk_041104_added
// import "@fortawesome/fontawesome-free/css/all.min.css";
import LayoutWrapper from "@/components/LayoutWrapper";
interface RootLayoutProps {
  children: React.ReactNode;
}
export const metadata = {
  // title: 'سارین&zwnj;مهر'
  title:`سارین مهر`
};

////zare_nk_041104_added_end


import BootstrapClient from "../components/BootstrapClient";

// export default function RootLayout({children}:{children:React.ReactNode}){  //zare_nk_041104_commented
export default async function RootLayout({ children }: RootLayoutProps) {      //zare_nk_041104_added
  ////zare_nk_041104_added_st(olgu)
  // const headersList = await headers();
  // const pathname = headersList.get("x-pathname") || "";
  // const fullUrl = headersList.get("x-url") || "";
  // const isLoginPage = pathname === "/login";
  // const isLoginPageOr = pathname === "/login" || pathname === "/tryreact";
  ////zare_nk_041104_added_end(olgu)

  {/* zare_nk_041104_commented_st */ }
  // return ( 
  //     <html lang="fa" dir="rtl">
  //      <body>
  //       <BootstrapClient />
  //       {children}
  //     </body> 
  //      </html>  
  // );
  {/* zare_nk_041104_commented_end */ }

  {/* zare_nk_041104_added_st */ }
  return (
    <html lang="fa" dir="rtl">
      <BootstrapClient />
      <LayoutWrapper>
        {children}
      </LayoutWrapper>
    </html>
  );
  {/* zare_nk_041104_added_end */ }
}