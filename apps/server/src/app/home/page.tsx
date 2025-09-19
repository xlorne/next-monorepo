import {HomePage} from "@/components/home";

export default function Page() {
    return (
        <div style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh",
            gap: "20px"
        }}>
            <div>
                Home Page
            </div>
            <HomePage/>
        </div>
    );
}
