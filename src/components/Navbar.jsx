import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { FaMoon, FaSun } from "react-icons/fa";
import NavImg from "../assets/FASCO.png";
import Button from "./ui/Button";

const Navbar = () => {
	const navigate = useNavigate();
	const [isDark, setIsDark] = useState(
		() => window.localStorage.getItem("theme") === "dark",
	);

	useEffect(() => {
		document.documentElement.classList.toggle("dark", isDark);
		window.localStorage.setItem("theme", isDark ? "dark" : "light");
	}, [isDark]);

	const handleSignup = () => {
		navigate("/signup");
	};

	return (
		<div className="">
			<div className=" container max-w-[1281px] pl-10">
				<nav className="flex justify-between gap-8 items-center p-10 ">
					<Link to="/">
						<img src={NavImg} alt="navimg" />
					</Link>
					<div className="flex justify-center items-center gap-10">
						<ul className="flex justify-center gap-14 p-4 text-[#484848]">
							<li>
								<Link to="/">Home</Link>
							</li>
							<li>
								<Link to="/deals">Deals</Link>
							</li>
							<li>
								<Link to="/new-arrivals">New Arrivals</Link>
							</li>
							<li>
								<Link to="/packages">Packages</Link>
							</li>
							<li>
								<Link to="/sgin-in">Sign in</Link>
							</li>
						</ul>
						<Button onSignup={handleSignup} text="Sign Up" />
						<button
							onClick={() => setIsDark((current) => !current)}
							aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
							aria-pressed={isDark}
							className="flex cursor-pointer items-center gap-2 rounded-md bg-orange-500 px-3 py-2 text-white"
						>
							{isDark ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
							{isDark ? "Light" : "Dark"}
						</button>
					</div>
				</nav>
			</div>
		</div>
	);
};

export default Navbar;
