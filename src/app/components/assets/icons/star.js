import * as React from "react";

const SvgStar = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={17}
        height={17}
        fill="none"
        {...props}
    >
        <path fill="#A7A7A7" d="M.25 7.75h16.5v1.5H.25z" />
        <path fill="#A7A7A7" d="M9.25.25v16.5h-1.5V.25z" />
        <path
            fill="#A7A7A7"
            d="M14.863 3.196 3.196 14.864l-1.06-1.061L13.802 2.136z"
        />
        <path
            fill="#A7A7A7"
            d="M13.804 14.864 2.137 3.197l1.06-1.061 11.668 11.667z"
        />
    </svg>
);
export default SvgStar;
