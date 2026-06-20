
shomarehAks=1;

function aksBaadi()
{
	
	if (shomarehAks==1)
	{
		raftanBehAks1()
		shomarehAks++;
	}
	else if (shomarehAks==2)
	{	
		raftanBehAks2()
		shomarehAks++;
	}
	else 
	{	
		raftanBehAks3()
		shomarehAks=1;
	}
}

function aksGhabli()
{
	
	if (shomarehAks==1)
	{	
		raftanBehAks3()
		shomarehAks=3;
	}
	else if (shomarehAks==3)
	{	
		raftanBehAks2()
		shomarehAks--;
	}
	else 
	{	
		raftanBehAks1()
		shomarehAks=1;
	}
}

function raftanBehAks1()
{		
		
		document.getElementById("aks1").style.left="0";
		document.getElementById("aks2").style.left="-100%";
		document.getElementById("aks3").style.left="-100%";

		document.getElementById("noghteh1").style.backgroundColor="rgb(240, 240, 240)";
		document.getElementById("noghteh1").style.opacity="1";
		document.getElementById("noghteh3").style.backgroundColor="rgb(100, 100, 100);";
		document.getElementById("noghteh3").style.opacity="0.3";
		document.getElementById("noghteh2").style.backgroundColor="rgb(100, 100, 100);";
		document.getElementById("noghteh2").style.opacity="0.3";
}
function raftanBehAks2()
{	
	
		document.getElementById("aks2").style.left="0";
		document.getElementById("aks1").style.left="-100%";
		document.getElementById("aks3").style.left="-100%";

		document.getElementById("noghteh2").style.backgroundColor="rgb(240, 240, 240)";
		document.getElementById("noghteh2").style.opacity="1";
		document.getElementById("noghteh1").style.backgroundColor="rgb(100, 100, 100);";
		document.getElementById("noghteh1").style.opacity="0.3";
		document.getElementById("noghteh3").style.backgroundColor="rgb(100, 100, 100);";
		document.getElementById("noghteh3").style.opacity="0.3";
}
function raftanBehAks3()
{

		document.getElementById("aks3").style.left="0";
		document.getElementById("aks2").style.left="-100%";
		document.getElementById("aks1").style.left="-100%";

		document.getElementById("noghteh3").style.backgroundColor="rgb(240, 240, 240)";
		document.getElementById("noghteh3").style.opacity="1";
		document.getElementById("noghteh2").style.backgroundColor="rgb(100, 100, 100);";
		document.getElementById("noghteh2").style.opacity="0.3";
		document.getElementById("noghteh1").style.backgroundColor="rgb(100, 100, 100);";
		document.getElementById("noghteh1").style.opacity="0.3";
}

function hoverSlider()
{
	document.getElementsByClassName("cadrdokme").style.display="flex";
}

function moshahedeBishtar()
{
	document.getElementsByClassName("edameBozorgTarin")[0].style.display ="block";
}
function moshahedeBishtarBastan()
{
	document.getElementsByClassName("edameBozorgTarin")[0].style.display ="none";
}