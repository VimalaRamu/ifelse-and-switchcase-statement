function runtests(testType)
{
switch (testType)
{
case "sanity":

    console.log("Sanity Test")
    break

case "Regression":

    console.log("Regression Test")
    break

case "Smoke":

    console.log("smoke Test")
    break

default:

    console.log("Smoke test is default")
}
}

runtests("sanity")
runtests("Regression")
runtests("Smoke")
runtests("random")


