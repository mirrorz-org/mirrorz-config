module.exports = async function () {
    const response = await fetch("https://mirrors.sjtug.sjtu.edu.cn/mirrorz/zhiyuan.json");
    return response.json();
}
