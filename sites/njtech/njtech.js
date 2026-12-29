module.exports = async function () {
  const response = await fetch("https://mirrors.njtech.edu.cn/mirrorz.json");
  return response.json();
};
