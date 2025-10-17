"use client";
import { formatString, removeDoubleQuotes } from "@/app/helperFuncions";
import Link from "next/link";
import { CiLocationOn } from "react-icons/ci";
import { GoStack } from "react-icons/go";
import StarRatings from "react-star-ratings";
import { motion } from "framer-motion";

const CollegeListingCard = ({ object, GridMode = false }) => {
  const image_url = process.env.NEXT_PUBLIC_IMAGE_URL;

  const coloredStars = 8 / 2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: false, amount: 0.1 }}
      data-aos="fade-up"
      className={`relative overflow-hidden border bg-white rounded-lg p-2 ${
        GridMode ? "md:p-2" : "md:p-3"
      }`}
    >
      <div className="absolute  top-8 right-1">
        <p className="pt-1">
          {removeDoubleQuotes(object.naac_grade) && (
            <img
              loading="lazy"
              src={`/naac-rating-image/${removeDoubleQuotes(
                object.naac_grade.toUpperCase()
              )}.png`}
              alt=""
              className="h-8 md:h-10"
            />
          )}
        </p>
      </div>

      <div className="flex gap-3">
        {/* College Logo */}
        <img
          loading="lazy"
          src={`https://apna-api.admissionwala.com/upload/college/${object.img_folder}/logo/${object.logo}`}
          alt={object.college_name}
          className="h-[50px] w-[50px] obj rounded-full object-contain"
          onError={(e) => {
            e.target.onerror = null; // Prevents infinite loop in case fallback also fails
            e.target.src =
              "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAABKVBMVEX///+JiYn+/v6Hh4eEhITk5OSUlJSlpaXGxsb///z8//69vb3o7/WJiYuMiIeFgIq03PF5k6T39/eYh22HioX//Ojy682GhY67pYWNhYdimrn//P+VgXvi0LuIi46JiYb///fo4NGBiJCQhnfm4cz9+PL0//+Bg4aOiISKiI9yiKOikHbe176clXqSiIno7vLR0M7O3uj18efGwrqTmZ6rsLSzpZOIk5zBztnHt6qWi4Gor7uJf3dndojP3eyrl4eAiZrGtZ3h9PbcwqiHorq1mYHjzaiTsciti2GWfWuvxdSKi4CYrLbRyLft6MV+fo6u3Oxwi7Cbv+PErYy4zNykhHiOmrCVrbt1gJne2bfi0J3C8v2Cp860oH2GkqTJz9bo2trhz8Ngn7JVA4EOAAANqUlEQVR4nO2dC3fTRhbH9UpghowCQcFolczIcmJJIQ8cCFDXNCZNm4bw2C1t2O5uy3a//4fYOyPZdYhGtmLJlnPmf1rg2JbO/HRHd+69MxppmpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpJSxTIMAyE071ZMKgPaC38UPMgwMP+j5hpBLEjIf1/0mPkJCRU8RsPVNKYacb6ChD5CSwukNU3DBXvc4bM7y4uj58+PDiahgpsVgX8x0HbzRWhZpm7qC6LIDIOXr9p4nP/nHtfASNv+pmvNu81FZdIw/PYAY+TlEXIDYuwfftMzycKYT4gbxI6C5512/t2IABChrW6PEhsOMReHkug6iyIneP0dHtNLDeQfHveoyRgctjiAqRzS73fauYTQRdffhBEY0Jl3a4vJ1AmlNIrM4OVJHqGH2+j73uAoxtiCcUKTaXDa3gZ34ktsiLTDH6LBz6Grir66OJ2VmED4+js+IEgCsjbSfmyR5NdsccCGonrESHjWhlFdQgiO9Cenkfya248QYcFaszKh5N9gnIhFOx2IUmWE+NE5G9iQ6SSOLbPuYqY5JBSK+m/bSDYoGvj7Lkl/7TDdjBv37i6AjpbTCIwRQom++raNZYjG+qcwTgnp6kX/Xe7YUh/571v7ccOxk5aHZyvywGb98ZCQxexB7tBSE0Gk6SH0pkfjASE5BUIZ4ghhZAdnODeKrYeQ4UEo9qFl2nrqQciDXBtaJB3l7ejj/fw4vR6CNoLBPjxkEbVHCOU2HBISe/W+1CXVSEk56kPLGiXUpHU36KUDQuqu/n0RSjU8G0Lao1YcmdF4G2IgpOmwYtPV+0VrO/PTo4fgStP70BxDSBRhLaUIB1KE9VU5hEbyHy/H8UmCtUSYF9T5kAQfF579KU0lERrp8ApHLz29d+8O6Ojo3tMD/pUoRC48IS9zIGz4/tM7yzZPzCydhIS+O1oS38DAu+CE3FLI17b/7PYsk8fnkEqaOiGWGT7vtI1bQCgA0eE3EaTUIgFJkmXCayPB2xV8OwjR0nGLUcp/BPm0KB8Qk4DCzyvaHCfFyyEEZwLJdKhny93pIAMZN5hOL0Ml2RBr77vSGjEJ+x0+bMxnbrwcQk/bOo+olLAbn67govOwZakkX7r+2B3UGq/L2bf7Z1jUmhfWhv77DXAuMkLO3n8FiIVXfZShcgg/bLgxdWRGJJQy6x9YIM6C6aoKEFpZhB7yMPYfX9AoCmQ2FIp+xsjPn6OsRtMSYiBEzXOLMrmnSbrq6QrEdfUmzOylGBnY/34jDuxICpcctPMdMhaREEFu5H9ajWN73Jxb/xfszWPEmLaXQryGD38IIVgbN9EWnrUX8j70PF9r/uo4ji4dDlO5D1bqTpg9WkDAtrkxBi45amdFK14p50uZxFqszdblCcROxUP4uhPyyoEHcX0zCtjlATTv1hEKA2K0ddyIL4LTkxvEffUn5NWt3a6rM9MJdlZks/CLS8irWH6zFZJIJ7YTXK7cRkKt+cR1HGrbkc2CzysVEmZHbXDA4Q8NB06SF7UxxhqfT1CRyJuXXoHP83dbcXISwhw96J9gwyvSV6cm9AzNf9ygum3nrwNjH9+2C2VPQAhe1PO3uuFgflMHUwaXfAlBAY86ddTGV51C1EbNfEKi//MVH9wmbxnipzbQ1p7rpueIdQaRBdyLWpFVBNNH3kC42XMbfJWNzHy8+kZ2OgYuMl6DF4XG/NZddZ20/xNiAqLTAI9aoC9Mnz1Bu/0nUUyY9D5k0LY4Plsrllrwsd5v7pHYvnLt4I4GKxZYzTO9p+FL4f7VilkuYRyv/hvxkmIRQg81n3x0Luhg/YA4D4wZTvC5wHKecqoY68euKY+8Hd0h4X8KsInqKtxru3sZCQuBTDT1qBN1iZIqwputWE7I9JjtFBjHxDQW9tBWKysjg5uRhcG7A3A3MyT0tj/1BmtWrsuNI0h/CxHy2uPWXuRm9HwKYwYDj3oyYV2rtJr37z2pERv74dsiTgZpIhZtRW7WCERhzGARxKgnk1UMSiL0tMNj6ZMmgXXaLjISprGoFWfWYHnPNW2IkcCKsyPkqwAPf5fNzFhnJwW9KAYvGtpx5hi7b1JKyD4PwyfyqGWuVHjR7dk00E2SzKqBInB7Qf+LhjXkT0gHFwsMvrsXy3pEIvCoZvDHSXt8jFom4fazZcuC+IwMEXU9DJ4D4KS5eeJF18CLWtIIKSU0+eMF3KOOO3OZhL5/+CzqhdbAgoQEYfDlQKzEmMzvJV6Ux6JjTDj0qG0YF2dHyKfr/eadO8vMYmEYkuU7yZN/EMxo49qRnkEANlu9/FyME5qpR81ZEls+IRzLIdeWlp5yLR1wKuhExsTTv5AuCS9qy0PAQS+1wKdCxDreo5ZLaIgZ/dFP+EoTyPKMySKsxIsyu0GdMU8duTalMYnYeI9al1Vf6TOqHhpm9JMIPKoFHhVz2y8AIa+Moq2uJY3+rgvybu5RT7ScWa26EKKhF3WlPBmEPF3kWT+WZ/31IeSAkNHnZNLXFYpnm5zG5Yq2VnfCJBZ96H6V0U8kR+9fHkiz/hoR8ow+cigpQGjDuBkTNzfrnz8hFl60DRl964bPwQ+zfiMrRp0/4dCLtop40SuESdYvCht1JES5Gf0kGsSo2XXUOhCmGX1OpWccoYhRGzvtrNhw/oSJF93TY1O+qipfg6w/yPSotSAEL2rZ6V4GN1CS9fM66rsMj1otIUaQ26D/3u20+VT19Tx4GIuu3oxtVOBRiYhRv/Ko1RIi7IlQM+hglLGEVmT0BvzAvKEXHVUsNhW45FN4V9pWsQ054N4FafQ7bbGc/crZjXSOvlgsKpPwqGZwufZVjFotocF7IF/wRoMOfyrhao4zktHLynRFCPmj6cKjXq3rVUvIx3EGwxxc2z5/KuG6DSGjN8dn9JNIbCqT4VErvg+brcgNkuX7DzqiYDNKyC34xNHHZ/STyLVD8KjRNY9aFaHh83tws8UISb2I1X+Fk2ePDVHc4LFosYx+EjFiE+vnWRACoAEWvIAOmBI6Vl9YcbAhnqetcTd7wzFQSmgC4d9mQSi8aMthIR3YMHKCP/igwW9GNHFdtDChbhNzJoRgwd3zKKR/RSouc2hfeFQIBLSBFzXLcDKjhGRWhDCOt2yeLAx7IQE/Z/G9mnhH9cTskrlfihe9QjgzG2rgRQkPM4ZLhx3iRsxKPKqhTVoXvQFhWDWh5/PQcLfl0Cz7MPCoEDjyHzTKZUtEiKO7FRP6xsCLkoxok4b9jnCzXbdkLzo7QuFFjx0GJsxYvk8ofQkddevYvXHCO3dCD6HNhxHlXjTDhrwu1v/S7PZ0s+yBYmaEwosS8aRlRj90HRqbQcvWS/eisyMEQEhFdb4aNKMfOrF74cSRHsTV7GlXLSH3okm6RMpI+GpImHrRrk70EnL2OhImXjTSw0wvehsI0y5Kb141qz2h8KLiV3PbbbBiX8pj0cC1o5y1potK6KG2l8aic94rsipCZIiEdySjn5eqIky8KJPEorNUZb2UPz0njUVnqeruQxGLipPMCS1VZfdh8xgyetNm5RR3p1D5hNyLIl4XDeeMlqp8QgNhz2+2evrcvWiiKmyIvEPwomDCuUVqo6rgPsTI2P2V10Vvqw35JO/uBuU+tBY7X1dF6PC6aCWVpaIqn5CvQZ7sKdkZSREqQiFFOFcpwoUnvP2jhSJUhIkU4TxVRQaM2n9u1CKtEHL0huv+r2RC/GeNbKiz2I7L7aWQP22e18eGMdNZo9xe6iFts2daddGqYznhaamEhoEPn96rj57B/50yCT3Da/s1ejmw53veLFeyTy5j6s1bZWeoEeGUkLIz1IVQq8yMinAg1Uun1fw9DVr/3Rq8d63BwvtXPfLoUaPX8vp1lX1b9Az5Z06UvMb5UYte0HSVINtZQdK9l0beLBezxv2/Ft1nSrvy19dfaNf/XeAMubSjn/BhWsMfHobDbaqtfEJrsFzS1YOFeO8a35UQ4w/nxB482cgJZbu9eNyG6WrCiIRn/AHlaxf82rUcPYPs26JnmFxI7Of62waYJCU0T/MIPw3fLKcT9kf++5HrIU6Itl/0HNtJu58FhJ5kBw3Pf/PXu/Pibv9lx1i7qqvX7/pno59c//fkZyim5gtr34kGhPwtnTJChH/cD0fWvEK+VJ+kUCKTt3LwjD8xKdH5rmoyD+Lh9fOrE4Tihc7zfiFuvq7i8rflvhKb2mYK7s+fxrwboNYiuineeAz+VfpOZ+3R+YIRjtqQ6pENtyFGUhtihP03PenJai+iMxK8PkHy96Qg1Ma7daqpFZXN6Otf8DaWvtPZ57syb7pd56Ue8adR593gycXfIk5p5LCPZ7ljOH8MG/lvLGKTmO+pN+92F5Dw+bETnObvds4f+jRg2O/FdjA8blFk21Hc2DnJj6U9g28+7WnvW9YF2N1cpH7Kh/vgW8PPfw813/ABbkVP231hRhHv2vNu9cQyaRAEX9rjtrznmQh/mxHStpvLkRWG4byr25MrDN4eiK2lJ9/pd+mueA/nQujo6O5S4VyWH3CjQH8eMoZNLkYojQxqJmOK1t7I8pmfj+b1NzlDBdda7KRTtKQgVW49auqTJ80tehWQ2JX06xPlXZFpfzPNt6lFlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJQWWf8Hk1lNY+DSqtoAAAAASUVORK5CYII="; // Replace with your fallback image URL
            e.target.classList.add(
              "object-cover",
              "p-1",
              "border",
              "border-[var(--active-color)]"
            );
          }}
        />

        {/* College Details */}
        <div className="flex-1">
          {object.isVerified===1 && (
            <img
              loading="lazy"
              src={`/Others/verified.png`}
              alt=""
              className={`h-7 float-end ${!GridMode && "md:-mr-2 md:-mt-2"}`}
            />
          )}
          <Link
            href={`colleges/${
              object.slug
                ? object.slug
                : object.id + "-" + formatString(object.college_name)
            }`}
            className=" text-sm md:mr-[45px]  flex items-center gap-2 hover:underline underline-[var(--active-color)] text-[var(--active-color)] font-bold"
          >
            {removeDoubleQuotes(object.college_name)}{" "}
          </Link>

          <p className="flex items-center text-sm font-semibold mb-3 gap-1">
            <StarRatings
              rating={coloredStars}
              starRatedColor="#FFB800"
              starDimension="20px"
              starSpacing="1px"
            />
            8/10
          </p>
        </div>
      </div>
      <div className="flex gap-3">
        {!GridMode && (
          <div className="h-[50px] w-[50px] bg-transparent hidden md:block"></div>
        )}

        <div>
          <div className="flex mt-1 flex-wrap gap-2 md:gap-3 text-xs text-[var(--muted-color)]">
            <p className="flex capitalize gap-1 items-center">
              <CiLocationOn /> {object.city_name || "Coming Soon"} |
            </p>
            <p>Estd. - {object.established_year || "Coming Soon"}</p>
            <span>|</span>{" "}
            <p>
              Approved by -{" "}
              {removeDoubleQuotes(object.approved_by) || "Coming Soon"}{" "}
            </p>
            <p>
              Recognized by -{" "}
              {removeDoubleQuotes(object.recognized_by) || "Coming Soon"}
            </p>
            <span className="hidden md:block">|</span>{" "}
            <p>Type of - {object.type_of_college}</p>
          </div>
          <div className="text-sm mt-3 ">
            <p className="flex gap-2 mt-3 items-center text-[var(--muted-color)]">
              Popular Course: {object.popular_courses} |{" "}
              {object.popular_course_fee}
            </p>
          </div>
          <div className="text-sm mt-3 font-semibold text-[var(--muted-color)]">
            <p className="flex gap-2 mt-3 items-center">
              <GoStack /> Rank {object.popular_courses} out of 1000 College
              Directory
            </p>
          </div>
          <div
            className={`flex-1 grid grid-cols-2 gap-3 mt-2  ${
              !GridMode && "md:grid-cols-4"
            } `}
          >
            <Link
              href={`colleges/${
                object.slug
                  ? object.slug
                  : object.id + "-" + formatString(object.college_name)
              }`}
              className="mt-1 py-2 flex justify-center whitespace-nowrap text-xs border border-[var(--active-color)] text-white bg-[var(--active-color)] hover:shadow-lg hover:shadow-[var(--active-color)] font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize"
            >
              Apply now
            </Link>
            <button className="mt-1 py-2 whitespace-nowrap text-xs border border-[var(--active-color)] text-[var(--active-color)] hover:text-white hover:bg-[var(--active-color)] hover:shadow-lg hover:shadow-[var(--active-color)] font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize">
              Free counselling
            </button>
            <button className="mt-1 py-2 whitespace-nowrap text-xs border border-[var(--active-color)] text-white bg-[var(--active-color)] hover:shadow-lg hover:shadow-[var(--active-color)] font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize">
              Brochure
            </button>
            <Link
              href={`/compare?id=${object.id}&name=${formatString(
                object.college_name
              )}`}
              className="mt-1 py-2 flex justify-center whitespace-nowrap text-xs border border-[var(--active-color)] text-[var(--active-color)] hover:text-white hover:bg-[var(--active-color)] hover:shadow-lg hover:shadow-[var(--active-color)] font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize"
            >
              Compare
            </Link>
          </div>
        </div>
      </div>
      {/* Action Buttons */}
      {/* <div className="flex gap-3">
        
      </div> */}
    </motion.div>
  );
};

export default CollegeListingCard;
