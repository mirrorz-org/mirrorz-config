module.exports = async function () {
  const response = await fetch("https://mirrors.cqupt.edu.cn/api/mirrorz.json");
  return response.json();
}
