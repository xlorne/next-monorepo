'use client';
import {Button} from "@next-monorepo/ui";

export const HomePage = () => {

    return (
        <Button
            label={"My Button"}
            onClick={()=>alert("Clicked!")}
        />
    )
}