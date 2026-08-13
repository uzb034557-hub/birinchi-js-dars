// let x = 16
// let y = 23
// console.log(x == y)

// let x1 = 46
// let y1 = 23
// console.log(x1 === y1)

// let x2 = 26
// let y2= 13
// console.log(x2 != y2)

// let x3 = 10
// let y3 = 23
// console.log(x3 !== y3)

// let x4 = 10
// let y4 = 23
// console.log(x4 > y4)

// let x5 = 10
// let y5 = 23
// console.log(x5 < y5)

// let x6 = 10
// let y6 = 23
// console.log(x6 >= y6)

// let x7 = 10
// let y7 = 23
// console.log(x7 <= y7)

document.addEventListener('DOMContentLoaded', () => {
    const input = document.querySelector('.tugma input');
    const button = document.querySelector('.tugma button');

    function elementniTop() {
        const qiymat = input.value.trim();

        // Oldin yonib turgan qizil nurlarni o'chiramiz
        document.querySelectorAll('.highlight-active').forEach(el => {
            el.classList.remove('highlight-active');
        });

        if (qiymat === "") return;

        // Barcha <p> teglari ichidan qidiramiz
        const pTeglar = document.querySelectorAll('p');
        let topildi = false;

        pTeglar.forEach(p => {
            if (p.textContent.trim() === qiymat) {
                // <p> ning otasini (ya'ni box, box1, box2 yoki box3 ni) topamiz
                const box = p.parentElement;
                if (box) {
                    box.classList.add('highlight-active');
                    box.scrollIntoView({ behavior: 'smooth', block: 'center' }); // Ekran markaziga suradi
                    topildi = true;
                }
            }
        });

        if (!topildi) {
            alert('Bunday raqamli element topilmadi!');
        }
    }

    // Tugma va Enter hodisalari
    button.addEventListener('click', elementniTop);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') elementniTop();
    });
});