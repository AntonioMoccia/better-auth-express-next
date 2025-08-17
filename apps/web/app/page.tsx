import Image, { type ImageProps } from "next/image";
import { Button } from "@repo/ui/button";
import styles from "./page.module.css";
import {SignUpForm} from '../components/forms/SignUpForm';


export default function Home() {
  return (
    <div className=" h-screen w-screen flex flex-col items-center justify-center bg-gray-100">
      <SignUpForm />
    </div>
  );
}
