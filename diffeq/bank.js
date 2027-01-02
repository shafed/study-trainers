// The theory markup and literal practice records are the canonical editable bank.
const DU_THEORY_HTML=String.raw`<article class="q" data-b="K" data-src="lec" data-t="Линейное первого порядка" id="qk1" data-star="1" data-name="Решение линейного уравнения первого порядка">
<header><span class="num">К1</span><h4>Общее решение линейного уравнения первого порядка</h4><span class="tags">лекция 2</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=19" data-scan-pdf data-scan-pdf-pages="19,20" title="Филиппов, 2-е изд., 2007 · § 2, п. 4, кн. с. 18–19 (PDF с. 19–20)">Филиппов: § 2, п. 4 (линейное уравнение)</a></p>
<div class="f">
<p>Линейные уравнения — это те, в которые $y$ и $y'$ входят линейно, то есть в первой степени. Они приводятся к виду</p>
<div class="equation-target" data-equation-target="7" tabindex="-1" role="group" aria-label="Формула (7)"><div class="equation-expression">$$y'=a(x)y+b(x).$$</div><span class="equation-number" aria-hidden="true">(7)</span></div>
</div>
<div class="proof-idea">
<ol>
<li>Решить однородное уравнение разделением переменных: $y=c\varphi$.</li>
<li>Заменить константу на функцию: $y=c(x)\varphi(x)$.</li>
<li>Подставить: однородные члены сократятся, останется $c'\varphi=b$. Проинтегрировать.</li>
</ol>
</div>
<div class="proof-with-notes"><div class="pf">
<p>Чтобы решить это уравнение, сначала решаем уравнение<sup><button type="button" class="proof-footnote" data-proof-note="1" aria-label="Пояснение 1">1</button></sup></p>
<div class="equation-target" data-equation-target="8" tabindex="-1" role="group" aria-label="Формула (8)"><div class="equation-expression">$$y'=a(x)y.$$</div><span class="equation-number" aria-hidden="true">(8)</span></div>
<p>Разделяя переменные в однородном уравнении <button type="button" class="equation-ref" data-equation-ref="8" aria-label="Перейти к формуле (8)">(8)</button>, получаем</p>
$$\frac{y'}y=a(x),\qquad \int\frac{y'}y\,dx=\int a(x)\,dx+c_1,$$
$$\ln|y|=\int a(x)\,dx+c_1,\qquad |y|=e^{c_1}\varphi(x),$$
<p>где $\varphi(x)=e^{\int a(x)\,dx}$. Значит, $y=\pm e^{c_1}\varphi(x)=c\varphi(x)$ — решение уравнения <button type="button" class="equation-ref" data-equation-ref="8" aria-label="Перейти к формуле (8)">(8)</button>. Здесь $c$ — любое. Значение $c=0$ дает решение $y=0$, которое было потеряно при делении на $y$.</p>
<p>Теперь ищем решение уравнения <button type="button" class="equation-ref" data-equation-ref="7" aria-label="Перейти к формуле (7)">(7)</button> методом вариации постоянных. Заменяем постоянную $c$ на пока неизвестную функцию $c(x)$. Подставляя $y=c(x)\varphi(x)$ в <button type="button" class="equation-ref" data-equation-ref="7" aria-label="Перейти к формуле (7)">(7)</button>, получаем</p>
<div class="equation-target" data-equation-target="9" tabindex="-1" role="group" aria-label="Формула (9)"><div class="equation-expression">$$c'\varphi+c\varphi'=a(x)c\varphi+b(x).$$</div><span class="equation-number" aria-hidden="true">(9)</span></div>
<p>Так как $y=\varphi(x)$ — решение уравнения <button type="button" class="equation-ref" data-equation-ref="8" aria-label="Перейти к формуле (8)">(8)</button>, то $\varphi'=a(x)\varphi$, и из <button type="button" class="equation-ref" data-equation-ref="9" aria-label="Перейти к формуле (9)">(9)</button> имеем $c'\varphi=b(x)$. Находим $c'(x)$, затем $c(x)$, и получаем решение $y=c(x)\varphi(x)$ уравнения <button type="button" class="equation-ref" data-equation-ref="7" aria-label="Перейти к формуле (7)">(7)</button>.</p>
</div><div class="proof-note-bank" hidden><section data-note="1"><h4>Условия на коэффициенты</h4><p>Пусть коэффициенты $a(x)$ и $b(x)$ непрерывны на рассматриваемом интервале.</p></section></div></div>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="K" data-src="lec" data-t="Бернулли" id="qk2" data-name="Уравнение Бернулли сводится к линейному">
<header><span class="num">К2</span><h4>Уравнение Бернулли сводится к линейному</h4><span class="tags">лекция 2</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=20" data-scan-pdf data-scan-pdf-pages="20,21" title="Филиппов, 2-е изд., 2007 · § 2, п. 5, кн. с. 19–20 (PDF с. 20–21)">Филиппов: § 2, п. 5 (Бернулли)</a></p>
<div class="f">
<p>Уравнения Бернулли — это те, которые можно записать в виде</p>
<div class="equation-target" data-equation-target="10" tabindex="-1" role="group" aria-label="Формула (10)"><div class="equation-expression">$$y'=a(x)y+b(x)y^\alpha\qquad(\alpha\ne0,\ \alpha\ne1).$$</div><span class="equation-number" aria-hidden="true">(10)</span></div>
<p>При $\alpha=0$ и $\alpha=1$ это уравнение — линейное.</p>
</div>
<div class="proof-idea">
<ol>
<li>На участке $y\ne0$ разделить уравнение на $y^\alpha$.</li>
<li>Ввести $z=y^{1-\alpha}$ и распознать производную $z'$.</li>
<li>Решить линейное уравнение для $z$, вернуться к $y$ и отдельно проверить $y=0$.</li>
</ol>
</div>
<div class="proof-with-notes"><div class="pf">
<p>Чтобы решить уравнение <button type="button" class="equation-ref" data-equation-ref="10" aria-label="Перейти к формуле (10)">(10)</button>, надо обе его части разделить на $y^\alpha$<sup><button type="button" class="proof-footnote" data-proof-note="1" aria-label="Пояснение 1">1</button></sup></p>
$$y^{-\alpha}y'=a(x)y^{1-\alpha}+b(x)$$
<p>и ввести новую искомую функцию $z=y^{1-\alpha}$. Тогда</p>
$$z'=(1-\alpha)y^{-\alpha}y',$$
<p>и уравнение сводится к линейному</p>
$$\frac{z'}{1-\alpha}=a(x)z+b(x).$$
<p>Это уравнение решается методом, изложенным в п. 4. Надо помнить, что при делении на $y^\alpha$ в случае $\alpha&gt;0$ теряется решение $y=0$.</p>
</div><div class="proof-note-bank" hidden><section data-note="1"><h4>Условие деления</h4><p>Преобразование выполняется на интервале, где степени определены и $y\ne0$. Решение $y=0$ при $\alpha&gt;0$ проверяется отдельно.</p></section></div></div>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="K" data-src="lec" data-t="Единственность задачи Коши" id="qk3" data-card-reworked data-star="1" data-name="Единственность задачи Коши для линейной системы">
<header><span class="num">К3</span><h4>Единственность задачи Коши для линейной системы</h4><span class="tags">лекция 3</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=33" data-scan-pdf data-scan-pdf-pages="33,34,35,36" title="Филиппов, 2-е изд., 2007 · § 4, лемма 2, кн. с. 33–34 (PDF с. 34–35) · § 5, теорема 1, кн. с. 34–35 (PDF с. 35–36) · § 4, лемма 1, кн. с. 32–33 (PDF с. 33–34)">Филиппов: § 4, леммы 1–2; § 5, теорема 1</a></p>
<div class="f">
<p><b>Теорема о единственности решения задачи Коши.</b> Пусть матрица $A(t)$ и вектор-функция $f(t)$ непрерывны на интервале $(a,b)$. Тогда задача Коши</p>
$\begin{gathered}
\dot x=A(t)x+f(t),\\
x(t_0)=x_0.
\end{gathered}$
<p>Здесь $x(t)\in\mathbb{R}^n$ и $t_0\in(a,b)$. Задача имеет не более одного решения на $(a,b)$.</p>
</div>
<div class="proof-idea">
<ol>
<li>Вычесть решения с одним начальным условием: $\dot z=A(t)z$, $z(t_0)=0$.</li>
<li>Проинтегрировать уравнение и оценить норму разности.</li>
<li>Применить лемму Гронуолла с $C=0$ по обе стороны от $t_0$: $z\equiv0$, значит, $x\equiv y$.</li>
</ol>
</div>
<div class="proof-with-notes"><div class="pf">
<h5>Доказательство по лемме Гронуолла</h5>
<p><b>1. Вычитаем два решения.</b> Пусть $x(t)$ и $y(t)$ — два решения системы с одинаковым начальным условием $x(t_0)=y(t_0)=x_0$. Положим $z(t)=x(t)-y(t)$. При вычитании правая часть $f(t)$ сокращается:</p>
$$\begin{aligned}
\dot z(t)&=\dot x(t)-\dot y(t)\\
&=A(t)(x(t)-y(t))=A(t)z(t),\\
z(t_0)&=0.
\end{aligned}$$
<p>Достаточно показать, что решение этой однородной системы с нулевым начальным условием тождественно равно нулю.</p>
<p><b>2. Интегрируем и оцениваем норму.</b> При $t\ge t_0$ из $\dot z=A(t)z$ и $z(t_0)=0$ получаем</p>
$$z(t)=\int_{t_0}^{t} A(s)z(s)\,ds.$$
<p>Норма интеграла не превосходит интеграла нормы, а $\|A(s)z(s)\|\le\|A(s)\|\cdot\|z(s)\|$. Поэтому</p>
$$\|z(t)\|\le\int_{t_0}^{t}\|A(s)\|\,\|z(s)\|\,ds.$$
<p><b>3. По <button type="button" class="equation-ref" data-proof-note="1" aria-label="Открыть пояснение: лемме Гронуолла">лемме Гронуолла</button></b> (здесь $u(s)=\|z(s)\|$, $k(s)=\|A(s)\|$, $C=0$) получаем:</p>
$$0\le \|z(t)\|\le 0\cdot\exp\!\left(\int_{t_0}^{t}\|A(s)\|\,ds\right)=0.$$
<p>Слева от $t_0$ применяется та же оценка Гронуолла в обратном направлении<sup><button type="button" class="proof-footnote" data-proof-note="2" aria-label="Сноска: оценка слева от начальной точки">2</button></sup>. Следовательно, $z\equiv0$ на $(a,b)$, то есть $x\equiv y$ на всём этом интервале.</p>
</div>
<div class="proof-note-bank" hidden>
<section data-note="1">
<h4>Лемма Гронуолла: интегральная форма</h4>
<p>Если непрерывные $u,k\ge0$ и $C\ge0$ удовлетворяют неравенству $u(t)\le C+\int_{t_0}^{t}k(s)u(s)\,ds$ при $t\ge t_0$, то</p>
$u(t)\le C\exp\!\left(\int_{t_0}^{t}k(s)\,ds\right).$
<p>Действительно, правая часть исходного неравенства $v(t)=C+\int_{t_0}^{t}k(s)u(s)\,ds$ удовлетворяет $v(t_0)=C$ и $v'(t)=k(t)u(t)\le k(t)v(t)$. Умножаем на $e^{-\int_{t_0}^{t}k(s)\,ds}$: производная произведения неположительна. Отсюда следует оценка для $v$, а значит, и для $u\le v$.</p>
</section>
<section data-note="2"><h4>Как применить Гронуолла слева от $t_0$</h4>
<p>При $t&lt;t_0$ меняем порядок пределов: знак минус перед интегралом исчезает при взятии нормы.</p>
$$\|z(t)\|\le\int_{t}^{t_0}\|A(s)\|\,\|z(s)\|\,ds.$$
<p>Чтобы получить обычную форму леммы, положим $w(\tau)=z(t_0-\tau)$ при $\tau\ge0$. Неравенство становится</p>
$$\|w(\tau)\|\le\int_0^\tau\|A(t_0-r)\|\,\|w(r)\|\,dr.$$
<p>По лемме с $C=0$ имеем $w=0$, а значит, $z=0$ слева от $t_0$.</p>
</section></div></div>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="K" data-src="lec" data-t="Структура общего решения" id="qk4" data-card-reworked data-star="1" data-name="Общее решение: линейное уравнение и система">
<header><span class="num">К4</span><h4>Структура общего решения линейного неоднородного уравнения. Суперпозиция</h4><span class="tags">лекция 5</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=79" data-scan-pdf data-scan-pdf-pages="79,89" title="Филиппов, 2-е изд., 2007 · § 10, теорема 7, кн. с. 88 (PDF с. 89) · § 9, теорема 5, кн. с. 78 (PDF с. 79)">Филиппов: § 9, теорема 5; § 10, теорема 7</a></p>
<div class="f">
<h5>1. Одно линейное уравнение (теорема 7)</h5>
<p>Пусть коэффициенты $a_1,\ldots,a_n$ и правая часть $f$ непрерывны на интервале $(a,b)$. Общее решение линейного неоднородного уравнения <button type="button" class="equation-ref" data-equation-ref="14" aria-label="Перейти к формуле (14)">(14)</button></p>
<div class="equation-target" data-equation-target="14" tabindex="-1" role="group" aria-label="Формула (14)"><div class="equation-expression">$$y^{(n)}+a_1(t)y^{(n-1)}+\dots+a_n(t)y=f(t)$$</div><span class="equation-number" aria-hidden="true">(14)</span></div>
<p>равно сумме одного фиксированного частного решения $y_{\text{ч}}$ и общего решения $u_{\text{общ. одн.}}$ соответствующего однородного уравнения <button type="button" class="equation-ref" data-equation-ref="18" aria-label="Перейти к формуле (18)">(18)</button>. В нормированном виде оно записывается так:</p>
<div class="equation-target" data-equation-target="18" tabindex="-1" role="group" aria-label="Формула (18)"><div class="equation-expression">$$u^{(n)}+a_1(t)u^{(n-1)}+\dots+a_n(t)u=0.$$</div><span class="equation-number" aria-hidden="true">(18)</span></div>
<p>Итак, общее решение неоднородного уравнения имеет вид</p>
<div class="equation-target" data-equation-target="28" tabindex="-1" role="group" aria-label="Формула (28)"><div class="equation-expression">$$y_{\text{общ. неодн.}}=y_{\text{ч}}+u_{\text{общ. одн.}}.$$</div><span class="equation-number" aria-hidden="true">(28)</span></div>
<h5>2. Линейная система в матричном виде (теорема 5)</h5>
<p>Пусть матрица $A(t)$ размера $n\times n$ и вектор-функция $f(t)$ непрерывны на интервале $(a,b)$. Общее решение линейной неоднородной системы</p>
$$\dot x=A(t)x+f(t),\qquad x(t)\in\mathbb R^n,$$
<p>равно сумме одного фиксированного частного решения $\varphi$ и общего решения $u_{\text{общ. одн.}}$ соответствующей однородной системы $\dot u=A(t)u$:</p>
$$x_{\text{общ. неодн.}}=\varphi+u_{\text{общ. одн.}}.$$
</div>
<div class="proof-idea">
<ol>
<li>Для уравнения обозначить левую часть через $L$; для системы использовать $\dot x-A(t)x$.</li>
<li>Прибавить однородное решение к частному: правая часть не изменится.</li>
<li>Вычесть то же частное решение из произвольного: правая часть сократится.</li>
</ol>
</div>
<div class="proof-with-notes"><div class="pf">
<h5>1. Одно линейное уравнение: через оператор $L$</h5>
<p>Зафиксируем интервал, на котором рассматриваются решения. Обозначим левую часть уравнения через линейный оператор $L$<sup><button type="button" class="proof-footnote" data-proof-note="1" aria-label="Сноска: линейность оператора">1</button></sup>:</p>
$$L[y]=y^{(n)}+a_1(t)y^{(n-1)}+\dots+a_n(t)y.$$
<p><b>Формула даёт только решения.</b> Пусть $y_{\text{ч}}$ — фиксированное частное решение неоднородного уравнения, а $u$ — любое решение однородного. Тогда</p>
$$L[y_{\text{ч}}+u]=L[y_{\text{ч}}]+L[u]=f(t)+0=f(t).$$
<p><b>Формула даёт все решения.</b> Возьмём произвольное решение $v$ неоднородного уравнения и положим $u=v-y_{\text{ч}}$. Тогда</p>
$$L[u]=L[v]-L[y_{\text{ч}}]=f(t)-f(t)=0.$$
<p>Значит, $u$ решает однородное уравнение и $v=y_{\text{ч}}+u$. Итак, любая сумма такого вида является решением и любое решение имеет этот вид.</p>
<h5 data-du-matrix-proof tabindex="-1"><span data-du-matrix-label>2. Линейная система в матричном виде: почленное сложение и вычитание</span></h5>
<p>Рассмотрим на одном интервале неоднородную систему $\dot x=A(t)x+f(t)$ и соответствующую однородную систему $\dot u=A(t)u$, где $x,u,f(t)$ — столбцы из $n$ компонент, а $A(t)$ — матрица $n\times n$. Зафиксируем частное решение $\varphi$: $\dot\varphi=A(t)\varphi+f(t)$.</p>
<p><b>Формула даёт только решения.</b> Для любого решения $u$ однородной системы положим $x=\varphi+u$. Тогда</p>
$$\begin{aligned}
\dot x&=\dot\varphi+\dot u\\
&=(A(t)\varphi+f(t))+A(t)u\\
&=A(t)(\varphi+u)+f(t)=A(t)x+f(t).
\end{aligned}$$
<p><b>Формула даёт все решения.</b> Если $v$ — произвольное решение неоднородной системы, то для $u=v-\varphi$ получаем</p>
$$\begin{aligned}
\dot u&=\dot v-\dot\varphi\\
&=(A(t)v+f(t))-(A(t)\varphi+f(t))\\
&=A(t)(v-\varphi)=A(t)u.
\end{aligned}$$
<p>Значит, любое решение имеет вид $v=\varphi+u$, где $u$ — решение однородной системы. Если $X(t)$ — её фундаментальная матрица, то общее решение записывается как $x(t)=\varphi(t)+X(t)c$, где $c$ — произвольный постоянный вектор.</p>
<p>Одно уравнение порядка $n$ получается как частный случай: достаточно взять $x=(y,y',\ldots,y^{(n-1)})^{\mathsf T}$<sup><button type="button" class="proof-footnote" data-proof-note="2" aria-label="Сноска: переход от уравнения к системе">2</button></sup>. Первая компонента суммы векторов даёт формулу <button type="button" class="equation-ref" data-equation-ref="28" aria-label="Перейти к формуле (28)">(28)</button>.</p>
</div>
<div class="proof-note-bank" hidden>
<section data-note="1"><h4>Почему $L$ линейный?</h4><p>$L$ — сокращение для левой части уравнения, а не новый метод решения. Для констант $\alpha,\beta$ имеем $L[\alpha v+\beta w]=\alpha L[v]+\beta L[w]$: производная суммы равна сумме производных, а коэффициенты $a_i(t)$ одинаковы для всех функций, к которым применяется оператор.</p></section>
<section data-note="2"><h4>Как перейти от одного уравнения к системе</h4><p>Полагаем $x_i=y^{(i-1)}$ для $i=1,\ldots,n$. Тогда $\dot x_i=x_{i+1}$ для $i=1,\ldots,n-1$, а исходное уравнение даёт</p>
$$\dot x_n=-a_n(t)x_1-a_{n-1}(t)x_2-\dots-a_1(t)x_n+f(t).$$
<p>Это система с вектором правой части $(0,\ldots,0,f(t))^{\mathsf T}$. Обратно, из первых $n-1$ строк следует, что компоненты решения являются производными $x_1$, а последняя строка даёт исходное уравнение для $y=x_1$.</p></section>
</div></div>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="K" data-src="lec" data-t="ФСР и общее решение" id="qk5" data-card-reworked data-name="Существование ФСР и общее решение">
<header><span class="num">К5</span><h4>Существование ФСР и общее решение</h4><span class="tags">лекция 5</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=70" data-scan-pdf data-scan-pdf-pages="70,73,74,75,82,83,84,85" title="Филиппов, 2-е изд., 2007 · § 9, п. 3 и теорема 2, кн. с. 73–74 (PDF с. 74–75) · § 10, лемма 5 и теорема 6, кн. с. 82–84 (PDF с. 83–85) · § 9, теорема 1 и лемма 3, кн. с. 69, 72 (PDF с. 70, 73) · § 10, п. 1, кн. с. 81 (PDF с. 82)">Филиппов: § 9, теоремы 1–2 и лемма 3; § 10, лемма 5 и теорема 6</a></p>
<div class="f">
<p>Пусть коэффициенты непрерывны на рассматриваемом интервале. Рассмотрим линейное однородное уравнение:</p>
<div class="equation-target" data-equation-target="18" tabindex="-1" role="group" aria-label="Уравнение (18)"><div class="equation-expression">$$a_0(t)y^{(n)}+a_1(t)y^{(n-1)}+\dots+a_n(t)y=0,\quad a_0(t)\ne0.$$</div><span class="equation-number" aria-hidden="true">(18)</span></div>
<h5>1. Существование фундаментальной системы решений</h5>
<p>У однородного уравнения порядка $n$ есть $n$ линейно независимых решений $y_1,\ldots,y_n$. Они образуют фундаментальную систему решений (ФСР).</p>
<h5>2. Общее решение</h5>
<p>Для любой ФСР каждое решение уравнения единственным образом представляется в виде</p>
$$y=c_1y_1+\ldots+c_ny_n,$$
<p>где $c_1,\ldots,c_n$ — постоянные. И наоборот, любая такая линейная комбинация является решением.</p>
</div>
<div class="proof-idea">
<ol>
<li>Свести уравнение порядка $n$ к системе первого порядка.</li>
<li>Решить $n$ задач Коши с начальными векторами из базиса.</li>
<li>Взять первые координаты и проверить их линейную независимость.</li>
<li>По линейности любая комбинация решений тоже является решением.</li>
<li>Подобрать коэффициенты по начальным данным и применить единственность.</li>
</ol>
</div>
<div class="proof-with-notes"><div class="pf">
<h5>1. Доказательство существования ФСР</h5>
<p>Введём замену:</p>
<div class="equation-target" data-equation-target="15" tabindex="-1" role="group" aria-label="Замена (15)"><div class="equation-expression">$$x=(y,y',\ldots,y^{(n-1)})^{\mathsf T}.$$</div><span class="equation-number" aria-hidden="true">(15)</span></div>
<p>Тогда уравнение <button type="button" class="equation-ref" data-equation-ref="18" aria-label="Перейти к уравнению (18)">(18)</button> переходит в однородную систему первого порядка $x'=A(t)x$:</p>
<div class="equation-target" data-equation-target="16" tabindex="-1" role="group" aria-label="Система (16)"><div class="equation-expression">$$\begin{aligned}
x_i'&=x_{i+1},\qquad i=1,\ldots,n-1,\\
x_n'&=-\sum_{j=1}^n \frac{a_{n+1-j}(t)}{a_0(t)}x_j.
\end{aligned}$$</div><span class="equation-number" aria-hidden="true">(16)</span></div>

<p>Выберем точку $t_0\in(\alpha,\beta)$ и базис $b^1,\ldots,b^n$ пространства $\mathbb R^n$. Для каждого $j=1,\ldots,n$ решаем свою задачу Коши:</p>
$$x'=A(t)x,\qquad x(t_0)=b^j.$$
<p>Матрица $A(t)$ непрерывна, потому что коэффициенты уравнения непрерывны и $a_0(t)\ne0$. По <button type="button" class="equation-ref" data-proof-note="1" aria-label="Открыть пояснение: теореме о существовании и единственности (К3 — единственность)">теореме о существовании и единственности (К3 — единственность)</button> каждая из этих задач Коши имеет ровно одно решение $x^j(t)$ на всём интервале.</p>
<p>Берём из каждого векторного решения его первую координату: $y_j(t)=x_1^j(t)$. Она решает исходное уравнение, а остальные координаты $x^j$ — это производные $y_j',\ldots,y_j^{(n-1)}$.</p>
<p>Проверим линейную независимость. Пусть линейная комбинация с постоянными коэффициентами равна нулю на всём интервале:</p>
$$c_1y_1(t)+\ldots+c_ny_n(t)\equiv0.$$
<p>Та же комбинация первых производных тоже равна нулю. Так же для второй производной и вплоть до порядка $n-1$. Собираем эти равенства в один вектор:</p>
$$c_1x^1(t)+\ldots+c_nx^n(t)\equiv0.$$
<p>Подставляем $t=t_0$: получаем $c_1b^1+\ldots+c_nb^n=0$. Векторы $b^j$ образуют базис, поэтому все $c_j=0$. Значит, функции $y_1,\ldots,y_n$ линейно независимы и образуют ФСР.</p>
<h5>2. Доказательство формулы общего решения</h5>
<p>Пусть $y_1,\ldots,y_n$ — произвольная ФСР уравнения <button type="button" class="equation-ref" data-equation-ref="18" aria-label="Перейти к уравнению (18)">(18)</button>. Докажем оба направления.</p>
<h6>Любая линейная комбинация является решением</h6>
<p>Обозначим левую часть уравнения через $L[y]$. Пусть $y=c_1y_1+\ldots+c_ny_n$, где $c_1,\ldots,c_n$ — постоянные. По линейности</p>
$$L[y]=c_1L[y_1]+\ldots+c_nL[y_n]=0,$$
<p>потому что $L[y_j]=0$ для каждого $j$. Значит, $y$ тоже решение.</p>
<h6>Любое решение является линейной комбинацией</h6>
<p>Возьмём произвольное решение $y$ и зафиксируем точку $t_0$ на интервале. Подберём коэффициенты так, чтобы у функции</p>
$$z=c_1y_1+\ldots+c_ny_n$$
<p>в точке $t_0$ были те же начальные данные, что и у $y$. Для этого решим систему:</p>
$$\begin{aligned}
c_1y_1(t_0)+\ldots+c_ny_n(t_0)&amp;=y(t_0),\\
c_1y_1'(t_0)+\ldots+c_ny_n'(t_0)&amp;=y'(t_0),\\
&amp;\ \vdots\\
c_1y_1^{(n-1)}(t_0)+\ldots+c_ny_n^{(n-1)}(t_0)&amp;=y^{(n-1)}(t_0).
\end{aligned}$$
<p>Матрица этой системы относительно неизвестных $c_1,\ldots,c_n$:</p>
$$\begin{pmatrix}
y_1(t_0)&amp;\ldots&amp;y_n(t_0)\\
y_1'(t_0)&amp;\ldots&amp;y_n'(t_0)\\
\vdots&amp;&amp;\vdots\\
y_1^{(n-1)}(t_0)&amp;\ldots&amp;y_n^{(n-1)}(t_0)
\end{pmatrix}.$$
<p>Её определитель — вронскиан $W(t_0)$. Он не равен нулю<sup><button type="button" class="proof-footnote" data-proof-note="2" aria-label="Почему вронскиан не равен нулю">2</button></sup>, поэтому коэффициенты определяются однозначно.</p>
<p>Функции $y$ и $z$ решают одно и то же уравнение и имеют одинаковые начальные данные. По теореме единственности задачи Коши они совпадают на всём интервале:</p>
$$y\equiv z=c_1y_1+\ldots+c_ny_n.$$
<p>Другой набор коэффициентов для того же $y$ тоже должен удовлетворять выписанной системе, а у неё только одно решение. Итак, ФСР образует базис пространства решений.</p>
</div><div class="proof-note-bank" hidden><section data-note="1"><h4><button type="button" class="equation-ref" data-du-note-card="К3" aria-label="Открыть карточку К3">Теорема 1: существование и единственность (К3 — единственность)</button></h4><p><b>Теорема 1 (§ 9, с. 69).</b> Для линейной системы с непрерывными коэффициентами каждое начальное условие задаёт единственное решение на всём рассматриваемом интервале. Поэтому совпадение двух решений в одной точке влечёт их совпадение на интервале.</p></section><section data-note="2"><h4>Почему вронскиан не равен нулю</h4><p>Если бы $W(t_0)=0$, у выписанной системы с нулевой правой частью был бы ненулевой набор коэффициентов. Соответствующая линейная комбинация решений имела бы нулевые начальные данные и по единственности совпала бы с нулевым решением. Это противоречит линейной независимости ФСР. См. также лемму 3 Филиппова (§ 9, с. 72) для систем.</p></section></div></div>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="K" data-src="lec" data-t="Зависимость ⇒ W≡0" id="qk6" data-card-reworked data-star="1" data-name="Линейно зависимые функции имеют W ≡ 0">
<header><span class="num">К6</span><h4>Линейно зависимые функции имеют $W\equiv0$</h4><span class="tags">лекция 6</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=85" data-scan-pdf data-scan-pdf-pages="85" title="Филиппов, 2-е изд., 2007 · § 10, п. 2, формула (23), кн. с. 84 (PDF с. 85)">Филиппов: § 10, формула (23)</a></p>
<div class="f">
<p><b>Утверждение.</b> Если функции $y_1,\ldots,y_n$ класса $C^{n-1}$ линейно зависимы на интервале $(a,b)$, то их вронскиан тождественно равен нулю: $\forall t\in(a,b):\ W(t)=0$.</p>
<p><b>Определение.</b> Детерминантом Вронского (вронскианом) для $n$ функций $y_1,\ldots,y_n$ класса $C^{n-1}$ называется детерминант</p>
<div class="equation-target" data-equation-target="23" tabindex="-1" role="group" aria-label="Формула (23)"><div class="equation-expression">$$W(t)=\begin{vmatrix}y_1&amp;\ldots&amp;y_n\\ y'_1&amp;\ldots&amp;y'_n\\ \vdots&amp;&amp;\vdots\\ y_1^{(n-1)}&amp;\ldots&amp;y_n^{(n-1)}\end{vmatrix}.$$</div><span class="equation-number" aria-hidden="true">(23)</span></div>
</div>
<div class="proof-idea">
<ol>
<li>Взять нетривиальную линейную комбинацию функций, которая тождественно равна нулю.</li>
<li>Продифференцировать её до порядка $n-1$: столбцы вронскиана зависимы, поэтому $W\equiv0$.</li>
</ol>
</div>
<div class="proof-with-notes"><div class="pf">
<h5>Кратко, по Филиппову</h5>
<p>Из линейной зависимости функций следует линейная зависимость столбцов вронскиана, поэтому его определитель тождественно равен нулю.</p>
<h5>Подробно</h5>
<p>По определению линейной зависимости существуют постоянные $c_1,\ldots,c_n$, не все нулевые, такие что</p>
$$\forall t\in(a,b):\quad \sum_{j=1}^n c_j y_j(t)=0.$$
<p>Дифференцируем это равенство до порядка $n-1$. Вместе с исходным равенством получаем</p>
$$\sum_{j=1}^n c_j y_j^{(k)}(t)=0,\qquad k=0,\ldots,n-1.$$
<p>При каждом $t$ это означает, что линейная комбинация столбцов матрицы Вронского с коэффициентами $c_1,\ldots,c_n$ равна нулевому столбцу. Коэффициенты не все нулевые, значит столбцы линейно зависимы. Поэтому $\forall t\in(a,b):\ W(t)=0$.</p>
</div></div>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="K" data-src="lec" data-t="W(t0)=0 ⇒ зависимы" id="qk7" data-card-reworked data-star="1" data-name="Решения ЛОДУ с W(t₀)=0 линейно зависимы">
<header><span class="num">К7</span><h4>Решения ЛОДУ с $W(t_0)=0$ линейно зависимы</h4><span class="tags">лекция 6</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=70" data-scan-pdf data-scan-pdf-pages="70,73,83,84,85,86" title="Филиппов, 2-е изд., 2007 · § 9, лемма 3, кн. с. 72 (PDF с. 73) · § 10, п. 2, кн. с. 84–85 (PDF с. 85–86) · § 9, теорема 1, кн. с. 69 (PDF с. 70) · § 10, лемма 5, кн. с. 82–83 (PDF с. 83–84)">Филиппов: § 9, теорема 1 и лемма 3; § 10, лемма 5 и п. 2</a></p>
<div class="f">
<p>Пусть коэффициенты $a_0,\ldots,a_n$ непрерывны на $(a,b)$ и $a_0(t)\ne0$ на всём интервале. Рассмотрим решения $y_1,\ldots,y_n$ линейного однородного уравнения</p>
<div class="equation-target" data-equation-target="18" tabindex="-1" role="group" aria-label="Уравнение (18)"><div class="equation-expression">$$a_0(t)y^{(n)}+a_1(t)y^{(n-1)}+\dots+a_n(t)y=0,\qquad a_0(t)\ne0.$$</div><span class="equation-number" aria-hidden="true">(18)</span></div>
<p>Их вронскиан:</p>
<div class="equation-target" data-equation-target="23" tabindex="-1" role="group" aria-label="Вронскиан (23)"><div class="equation-expression">$$W(t)=\begin{vmatrix}y_1&amp;\cdots&amp;y_n\\ y'_1&amp;\cdots&amp;y'_n\\ \vdots&amp;&amp;\vdots\\ y_1^{(n-1)}&amp;\cdots&amp;y_n^{(n-1)}\end{vmatrix}.$$</div><span class="equation-number" aria-hidden="true">(23)</span></div>
<p>Если $W(t_0)=0$ хотя бы в одной точке $t_0\in(a,b)$, то решения $y_1,\ldots,y_n$ линейно зависимы на $(a,b)$ и $W(t)\equiv0$.</p>
</div>
<div class="proof-idea">
<ol>
<li>Из $W(t_0)=0$ взять нетривиальную комбинацию решений с нулевыми начальными данными.</li>
<li>По единственности комбинация тождественно равна нулю: решения зависимы.</li>
<li>По К6 вронскиан тождественно равен нулю.</li>
</ol>
</div>
<div class="proof-with-notes"><div class="pf">
<p><b>1.</b> Так как $W(t_0)=0$, столбцы матрицы Вронского в точке $t_0$ линейно зависимы. Поэтому существуют постоянные $c_1,\ldots,c_n$, не все нулевые, такие что</p>
$$\sum_{i=1}^{n}c_i y_i^{(k)}(t_0)=0,\qquad k=0,\ldots,n-1.$$
<p><b>2.</b> Положим $y(t)=\sum_{i=1}^{n}c_i y_i(t)$. По <button type="button" class="equation-ref" data-proof-note="1" aria-label="Открыть К4">линейности и однородности (К4)</button> это решение уравнения <button type="button" class="equation-ref" data-equation-ref="18" aria-label="Перейти к уравнению (18)">(18)</button>. По шагу 1 его начальные данные нулевые:</p>
$$y(t_0)=y'(t_0)=\cdots=y^{(n-1)}(t_0)=0.$$
<p><b>3.</b> Нулевая функция решает то же уравнение и имеет те же начальные данные. По <button type="button" class="equation-ref" data-proof-note="2" aria-label="Открыть пояснение: теореме единственности задачи Коши (К3)">теореме единственности задачи Коши (К3)</button> $y\equiv0$ на $(a,b)$. Значит, $\sum_{i=1}^{n}c_i y_i(t)\equiv0$ при не всех нулевых $c_i$, то есть функции линейно зависимы.</p>
<p><b>4.</b> По <button type="button" class="equation-ref" data-proof-note="3" aria-label="Открыть К6">К6</button> из линейной зависимости функций следует $W(t)\equiv0$.</p>
</div><div class="proof-note-bank" hidden><section data-note="1"><h4><button type="button" class="equation-ref" data-du-note-card="К4" aria-label="Открыть карточку К4">К4: линейность и суперпозиция</button></h4><p>Обозначим левую часть уравнения через $L[y]$. Уравнение однородное, поэтому $L[y_i]=0$ для каждого $i$. По линейности оператора</p>
$$L\!\left[\sum_{i=1}^{n}c_i y_i\right]=\sum_{i=1}^{n}c_i L[y_i]=0.$$
<p>Значит, $y=\sum_{i=1}^{n}c_i y_i$ решает то же уравнение.</p></section><section data-note="2"><h4><button type="button" class="equation-ref" data-du-note-card="К3" aria-label="Открыть карточку К3">К3: единственность задачи Коши</button></h4><p>Делим уравнение на $a_0(t)$: коэффициенты остаются непрерывными на $(a,b)$. Два решения линейного уравнения порядка $n$ с одинаковыми значениями функции и её производных до порядка $n-1$ в точке $t_0$ совпадают на всём интервале.</p></section><section data-note="3"><h4><button type="button" class="equation-ref" data-du-note-card="К6" aria-label="Открыть карточку К6">К6: вронскиан линейно зависимых функций</button></h4><p>Если функции $y_1,\ldots,y_n$ класса $C^{n-1}$ линейно зависимы на $(a,b)$, то их вронскиан тождественно равен нулю: $\forall t\in(a,b):\ W(t)=0$.</p></section></div></div>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="K" data-src="lec" data-t="Формула Лиувилля и Остроградского" id="qk8" data-star="1" data-name="Формула Лиувилля и Остроградского">
<header><span class="num">К8</span><h4>Формула Лиувилля и Остроградского</h4><span class="tags">лекция 6</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=73" data-scan-pdf data-scan-pdf-pages="73,77,78,79,87" title="Филиппов, 2-е изд., 2007 · § 9, теорема 4, кн. с. 77–78 (PDF с. 78–79) · § 10, формула (24), кн. с. 86 (PDF с. 87) · § 9, леммы 3–4, кн. с. 72, 76–77 (PDF с. 73, 77–78)">Филиппов: § 9, леммы 3–4 и теорема 4; § 10, формула <button type="button" class="equation-ref" data-equation-ref="24" aria-label="Перейти к формуле (24)">(24)</button></a></p>
<div class="f">
<p><b>Теорема 4 (формула Лиувилля и Остроградского).</b> Пусть $W(t)$ — вронскиан любых $n$ решений системы</p>
<div class="equation-target" data-equation-target="10" tabindex="-1" role="group" aria-label="Формула (10)"><div class="equation-expression">$$x'_i=a_{i1}(t)x_1+\ldots+a_{in}(t)x_n,\qquad i=1,\ldots,n.$$</div><span class="equation-number" aria-hidden="true">(10)</span></div>
<p>Тогда для любых $t_0,t\in(\alpha,\beta)$</p>
<div class="equation-target" data-equation-target="11" tabindex="-1" role="group" aria-label="Формула (11)"><div class="equation-expression">$$W(t)=W(t_0)e^{\int_{t_0}^t s(\tau)\,d\tau},\qquad s(\tau)=\sum_{i=1}^{n}a_{ii}(\tau).$$</div><span class="equation-number" aria-hidden="true">(11)</span></div>
</div>
<div class="proof-idea">
<h5>Для системы</h5>
<ol>
<li>Продифференцировать вронскиан по строкам и подставить систему.</li>
<li>Вычесть кратные других строк: $D_i=a_{ii}W$.</li>
<li>Сложить слагаемые и решить $W'=\operatorname{tr}(A)W$.</li>
</ol>
<h5>Для уравнения через систему</h5>
<ol>
<li>Взять $y,y',\ldots,y^{(n-1)}$ как координаты; вронскиан не изменится.</li>
<li>На диагонали новой матрицы первые элементы нулевые, последний равен $-a_1/a_0$.</li>
<li>Подставить след матрицы в формулу для системы.</li>
</ol>
<h5>Для уравнения напрямую</h5>
<ol>
<li>Дифференцировать по строкам: кроме последней, все слагаемые равны нулю из-за одинаковых строк.</li>
<li>В последнюю строку подставить уравнение и убрать кратные других строк.</li>
<li>Получить $W'=-(a_1/a_0)W$ и решить его интегрирующим множителем.</li>
</ol>
</div>
<div class="proof-with-notes"><div class="pf">
<h5>Для системы</h5>
<p>Столбцы определителя $W(t)$ — решения системы <button type="button" class="equation-ref" data-equation-ref="10" aria-label="Перейти к формуле (10)">(10)</button>. Обозначим через $x_{ij}$ элемент в строке $i$ и столбце $j$. По правилу дифференцирования определителя $W'=D_1+\cdots+D_n$, где в $D_i$ дифференцируется только $i$-я строка<sup><button type="button" class="proof-footnote" data-proof-note="1" aria-label="Сноска: вид определителя Dᵢ">1</button></sup>.</p>
<p>По системе <button type="button" class="equation-ref" data-equation-ref="10" aria-label="Перейти к формуле (10)">(10)</button> эта строка имеет вид<sup><button type="button" class="proof-footnote" data-proof-note="2" aria-label="Сноска: откуда берутся элементы строки">2</button></sup>:</p>
$$\left(\sum_{k=1}^na_{ik}x_{k1},\ \ldots,\ \sum_{k=1}^na_{ik}x_{kn}\right).$$
<p>Пусть $r_k$ — $k$-я строка $W$. В $D_i$ на месте $i$-й строки стоит $\sum_{k=1}^n a_{ik}r_k$, а остальные строки совпадают со строками $W$.</p>
<ol>
<li><b>$k\ne i$.</b> Из $i$-й строки вычитаем $a_{ik}r_k$ для каждого $k\ne i$. Вычитаем кратные других строк, поэтому определитель не меняется. <button type="button" class="proof-footnote proof-note-example-link" data-proof-note="3" aria-label="Открыть пример вычитания строк для D₂">Пример с D₂</button></li>
<li><b>$k=i$.</b> В $i$-й строке остаётся только $a_{ii}r_i$. Выносим $a_{ii}$ из определителя. Все строки снова совпадают со строками $W$, поэтому $D_i=a_{ii}W$.</li>
</ol>
$$W'=D_1+\cdots+D_n=(a_{11}+\cdots+a_{nn})W=s(t)W.$$
<p>Здесь $s(t)$ то же, что в <button type="button" class="equation-ref" data-equation-ref="11" aria-label="Перейти к формуле (11)">(11)</button>. Если $W(t_0)=0$, то по <button type="button" class="equation-ref" data-proof-note="4" aria-label="Открыть пояснение: лемме 3 (К15; аналог К7)">лемме 3 (К15; аналог К7)</button> $W\equiv0$. Если $W(t_0)\ne0$, то по той же лемме $W$ нигде не обращается в нуль, так что $W'/W=s(t)$. Интегрируя от $t_0$ до $t$, получаем <button type="button" class="equation-ref" data-equation-ref="11" aria-label="Перейти к формуле (11)">(11)</button>.</p>
<h6>Следствие: для уравнения через систему</h6>
<div class="equation-target" data-equation-target="18" tabindex="-1" role="group" aria-label="Уравнение (18)"><div class="equation-expression">$$a_0(t)y^{(n)}+a_1(t)y^{(n-1)}+\dots+a_n(t)y=0,\qquad a_0(t)\ne 0.$$</div><span class="equation-number" aria-hidden="true">(18)</span></div>
<p>Здесь неизвестная функция одна, но уравнение имеет порядок $n$. Чтобы применить формулу <button type="button" class="equation-ref" data-equation-ref="11" aria-label="Перейти к формуле (11)">(11)</button> для систем первого порядка, берём $y$ и её производные до порядка $n-1$ как $n$ координат одного вектора. При $n=1$ остаётся только координата $y$, и переход не нужен.</p>
<div class="equation-target" data-equation-target="15" tabindex="-1" role="group" aria-label="Замена (15)"><div class="equation-expression">$$x=(y,y',\ldots,y^{(n-1)})^{\mathsf T}.$$</div><span class="equation-number" aria-hidden="true">(15)</span></div>
<p>Первые $n-1$ уравнений просто связывают соседние координаты: производная каждой равна следующей. Последнее уравнение получаем из <button type="button" class="equation-ref" data-equation-ref="18" aria-label="Перейти к уравнению (18)">(18)</button>, выразив $y^{(n)}$:</p>
<div class="equation-target" data-equation-target="16" tabindex="-1" role="group" aria-label="Система (16)"><div class="equation-expression">$$\begin{aligned}
x_i'&=x_{i+1},\qquad i=1,\ldots,n-1,\\
x_n'&=-\sum_{j=1}^n \frac{a_{n+1-j}(t)}{a_0(t)}x_j.
\end{aligned}$$</div><span class="equation-number" aria-hidden="true">(16)</span></div>
<div class="equation-target" data-equation-target="24" tabindex="-1" role="group" aria-label="Формула (24)"><div class="equation-expression">$$W(t)=W(t_0)e^{-\int_{t_0}^t\frac{a_1(\tau)}{a_0(\tau)}\,d\tau}.$$</div><span class="equation-number" aria-hidden="true">(24)</span></div>
<p>Вронскиан $W(t)$ для решений уравнения <button type="button" class="equation-ref" data-equation-ref="18" aria-label="Перейти к уравнению (18)">(18)</button> тот же, что для решений системы <button type="button" class="equation-ref" data-equation-ref="16" aria-label="Перейти к системе (16)">(16)</button>, а для системы справедлива формула <button type="button" class="equation-ref" data-equation-ref="11" aria-label="Перейти к формуле (11)">(11)</button>. В системе <button type="button" class="equation-ref" data-equation-ref="16" aria-label="Перейти к системе (16)">(16)</button> имеем $a_{ii}=0$ ($i=1,\ldots,n-1$), $a_{nn}=-a_1/a_0$. Поэтому в <button type="button" class="equation-ref" data-equation-ref="11" aria-label="Перейти к формуле (11)">(11)</button> подставляем $s(\tau)=-a_1(\tau)/a_0(\tau)$, и из <button type="button" class="equation-ref" data-equation-ref="11" aria-label="Перейти к формуле (11)">(11)</button> следует <button type="button" class="equation-ref" data-equation-ref="24" aria-label="Перейти к формуле (24)">(24)</button>.</p>
<h5>Для уравнения напрямую</h5>
<p>По схеме лекции 6: дифференцируем вронскиан самого уравнения <button type="button" class="equation-ref" data-equation-ref="18" aria-label="Перейти к уравнению (18)">(18)</button>, не переходя к системе.</p>
<ol>
<li><p>Обозначим через $r_m=(y_1^{(m-1)},\ldots,y_n^{(m-1)})$ $m$-ю строку $W$. В производной $W'$ каждый определитель получается заменой одной строки $r_m$ на $r_m'$. При $m&lt;n$ имеем $r_m'=r_{m+1}$. В таком определителе две одинаковые строки, поэтому он равен нулю. <button type="button" class="proof-footnote proof-note-example-link" data-proof-note="5" aria-label="Сноска: пример уравнения второго порядка">Пример при n = 2</button></p></li>
<li><p>Остаётся определитель с продифференцированной последней строкой. Подставляем исходное уравнение для каждого решения:</p>
$$r_n'=-\frac{a_1}{a_0}r_n-\frac{a_2}{a_0}r_{n-1}-\cdots-\frac{a_n}{a_0}r_1.$$
<p>Слагаемые с другими строками убираем, прибавляя к последней строке соответствующие кратные этих строк. Определитель не меняется. Из оставшейся строки выносим множитель, и получаем</p>
$$W'=-\frac{a_1}{a_0}W.$$</li>
<li><p>Умножаем на $e^{\int_{t_0}^t a_1(\tau)/a_0(\tau)\,d\tau}$: производная произведения равна нулю, а его значение при $t=t_0$ равно $W(t_0)$. Это даёт <button type="button" class="equation-ref" data-equation-ref="24" aria-label="Перейти к формуле (24)">(24)</button> без деления на $W$.</p></li>
</ol>
</div><div class="proof-note-bank" hidden><section data-note="1"><h4>Лемма 4: производная определителя</h4>
<p>Производная определителя равна сумме определителей: в каждом дифференцируется только одна строка. В $D_i$ это $i$-я строка.</p>
$$D_i=\begin{vmatrix}
x_{11} & \cdots & x_{1n}\\
\vdots & & \vdots\\
x'_{i1} & \cdots & x'_{in}\\
\vdots & & \vdots\\
x_{n1} & \cdots & x_{nn}
\end{vmatrix}.$$
<p>Штрихи стоят только в $i$-й строке. Если $i=1$ или $i=n$, строк над ней или под ней, соответственно, нет.</p>
</section><section data-note="2"><h4>Откуда берутся элементы строки</h4>
<p>$j$-й столбец решает систему (10). Её $i$-е уравнение для этого столбца:</p>
$$x'_{ij}=a_{i1}x_{1j}+\cdots+a_{in}x_{nj}
=\sum_{k=1}^na_{ik}x_{kj}.$$
<p>При $j=1,\ldots,n$ получаем все элементы $i$-й строки $D_i$.</p>
</section><section data-note="3"><h4>Вычитание строк на примере $D_2$</h4>
<p>Пусть $n=3$. У $D_2$ первая и третья строки остались как в $W$:</p>
$$D_2=\begin{vmatrix}
r_1\\
a_{21}r_1+a_{22}r_2+a_{23}r_3\\
r_3
\end{vmatrix}.$$
<p>Из второй строки вычитаем $a_{21}r_1$ и $a_{23}r_3$. Определитель не меняется, а во второй строке остаётся $a_{22}r_2$:</p>
$$D_2=\begin{vmatrix}
r_1\\
a_{22}r_2\\
r_3
\end{vmatrix}
=a_{22}\begin{vmatrix}
r_1\\
r_2\\
r_3
\end{vmatrix}
=a_{22}W.$$
</section><section data-note="4"><h4><button type="button" class="equation-ref" data-du-note-card="К15" aria-label="Открыть карточку К15">К15: лемма 3 о вронскиане решений системы</button> (<button type="button" class="equation-ref" data-du-note-card="К7" aria-label="Открыть карточку К7">аналог К7</button>)</h4>
<p>Пусть $W$ — вронскиан $n$ решений одной линейной однородной системы с непрерывными коэффициентами. Если $W(t_0)=0$ в одной точке, то решения линейно зависимы и $W\equiv0$ на всём интервале. Поэтому если $W(t_0)\ne0$, то $W$ нигде не обращается в нуль.</p>
</section><section data-note="5"><h4>Прямое доказательство при $n=2$</h4>
<p>Берём два решения уравнения $a_0y''+a_1y'+a_2y=0$. При дифференцировании вронскиана получаем</p>
$$W'=\underbrace{\begin{vmatrix}
y_1'&y_2'\\
y_1'&y_2'
\end{vmatrix}}_{0}
+\begin{vmatrix}
y_1&y_2\\
y_1''&y_2''
\end{vmatrix}.$$
<p>Первый определитель равен нулю: его строки одинаковы. Во втором используем само уравнение для обоих решений:</p>
$$W'=\begin{vmatrix}
y_1&y_2\\
-\frac{a_1}{a_0}y_1'-\frac{a_2}{a_0}y_1&
-\frac{a_1}{a_0}y_2'-\frac{a_2}{a_0}y_2
\end{vmatrix}.$$
<p>Ко второй строке прибавляем первую, умноженную на $a_2/a_0$. Слагаемые с $a_2$ исчезают, а из оставшейся строки выносим $-a_1/a_0$:</p>
$$W'=-\frac{a_1}{a_0}\begin{vmatrix}
y_1&y_2\\
y_1'&y_2'
\end{vmatrix}=-\frac{a_1}{a_0}W.$$
</section></div></div>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="K" data-src="lec" data-t="ФСР определяет уравнение" id="qk9" data-name="Построение уравнения по фундаментальной системе решений">
<header><span class="num">К9</span><h4>ФСР однозначно определяет коэффициенты уравнения</h4><span class="tags">лекция 6</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=87" data-scan-pdf data-scan-pdf-pages="87,88" title="Филиппов, 2-е изд., 2007 · § 10, п. 3, формула (25), кн. с. 86–87 (PDF с. 87–88)">Филиппов: § 10, формула (25)</a></p>
<div class="f">
<p><b>Построение линейного однородного уравнения по фундаментальной системе решений.</b> Пусть $u_1,\ldots,u_n$ — функции класса $C^n$, и их вронскиан $W(t)\ne0$ при $\alpha&lt;t&lt;\beta$. Тогда требуемое уравнение можно написать в виде</p>
<div class="equation-target" data-equation-target="25" tabindex="-1" role="group" aria-label="Формула (25)"><div class="equation-expression">$$\begin{vmatrix}
u_1&amp;\ldots&amp;u_n&amp;y\\
u'_1&amp;\ldots&amp;u'_n&amp;y'\\
\vdots&amp;&amp;\vdots&amp;\vdots\\
u_1^{(n-1)}&amp;\ldots&amp;u_n^{(n-1)}&amp;y^{(n-1)}\\
u_1^{(n)}&amp;\ldots&amp;u_n^{(n)}&amp;y^{(n)}
\end{vmatrix}=0.$$</div><span class="equation-number" aria-hidden="true">(25)</span></div>
</div>
<div class="proof-idea">
<ol>
<li>Добавить к столбцам ФСР столбец из $y$ и её производных.</li>
<li>Разложить определитель по этому столбцу: старший коэффициент равен $W\ne0$.</li>
<li>Подставить каждую функцию ФСР: два столбца совпадут, определитель обнулится.</li>
</ol>
</div>
<div class="proof-with-notes"><div class="pf">
<p>Покажем это. Здесь функции $u_1,\ldots,u_n$ известны, $y$ — неизвестная функция. Разлагая детерминант по элементам последнего столбца, получаем</p>
$$a_0(t)y^{(n)}+a_1(t)y^{(n-1)}+\ldots+a_n(t)y=0$$
<p>— линейное однородное уравнение. Коэффициенты $a_i(t)$ непрерывны, так как выражаются через непрерывные функции $u_j^{(k)}$ ($j=1,\ldots,n$; $k=0,1,\ldots,n$); $a_0(t)=W(t)\ne0$ на интервале $(\alpha,\beta)$. Функции $u_1,\ldots,u_n$ являются решениями этого уравнения, так как при $y(t)=u_j(t)$ детерминант имеет два одинаковых столбца, поэтому равен нулю.<sup><button type="button" class="proof-footnote" data-proof-note="1" aria-label="Пояснение 1">1</button></sup></p>
</div><div class="proof-note-bank" hidden><section data-note="1"><h4>Почему коэффициенты единственны после нормировки</h4><p><b>Почему уравнение единственно после нормировки.</b> Делим на $W(t)\ne0$ и приводим уравнение к виду $y^{(n)}+p_1y^{(n-1)}+\cdots+p_ny=0$. Подстановка $u_1,\ldots,u_n$ даёт линейную систему на $p_1,\ldots,p_n$ с определителем $\pm W(t)\ne0$, поэтому коэффициенты однозначны. Без нормировки уравнение можно умножить на любую нигде не обращающуюся в нуль функцию.</p></section></div></div>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="K" data-src="lec" data-t="Изображение производной" id="qk10" data-star="1" data-name="Изображение производной">
<header><span class="num">К10</span><h4>Изображение производной</h4><span class="tags">лекции 7–8</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a href="https://mph1.phys.spbu.ru/~ivanov/3kypc/Files/s5_Lectures.pdf#page=100" class="filippov-ref" data-scan-pdf target="_blank" rel="noopener">Пожарский: с. 100, теорема 13.5</a> · <a class="filippov-ref" href="../archive/files/diffeq/Экзамен/Преобразование Лапласа.pdf#page=1" data-scan-pdf>Таблица курса (формулы)</a></p>
<div class="f"><div>Пусть $F=\mathcal L\{f\}$, а $f,f',\ldots,f^{(n)}$ экспоненциального порядка с общей оценкой $|f^{(k)}(t)|\le Ce^{s_0t}$. Предположим, что $f,\ldots,f^{(n-1)}$ абсолютно непрерывны на каждом $[0,T]$. Тогда при $\operatorname{Re}p&gt;s_0$:
$$\mathcal L\{f^{(n)}\}(p)=p^nF(p)-\sum_{k=0}^{n-1}p^{n-1-k}f^{(k)}(0+).$$
В частности, $\mathcal L\{f'\}=pF-f(0+)$ и $\mathcal L\{f''\}=p^2F-pf(0+)-f'(0+)$.</div></div>
<div class="proof-idea">
<ol>
<li>Проинтегрировать по частям.</li>
<li>Член на бесконечности исчезает, при нуле остаётся $-f(0+)$.</li>
<li>Для производной порядка $n$ повторить этот шаг по индукции.</li>
</ol>
</div>
<ol class="pf"><li>Интегрируем по частям на $[0,T]$:
$$\int_0^T f'(t)e^{-pt}\,dt=f(T)e^{-pT}-f(0+)+p\int_0^T f(t)e^{-pt}\,dt.$$</li>
<li>При $T\to\infty$ первый член исчезает: $|f(T)e^{-pT}|\le Ce^{-(\operatorname{Re}p-s_0)T}\to0$. Получаем $\mathcal L\{f'\}=pF-f(0+)$.</li>
<li>Если формула верна для порядка $m$, то применяем её случай $n=1$ к $f^{(m)}$:
$$\mathcal L\{f^{(m+1)}\}=p\,\mathcal L\{f^{(m)}\}-f^{(m)}(0+).$$
Подставляем формулу порядка $m$ и получаем формулу порядка $m+1$.</li></ol>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="K" data-src="lec" data-t="Смещение и запаздывание" id="qk11" data-star="1" data-name="Теоремы смещения и запаздывания">
<header><span class="num">К11</span><h4>Теоремы смещения и запаздывания</h4><span class="tags">лекции 7–8</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a href="https://mph1.phys.spbu.ru/~ivanov/3kypc/Files/s5_Lectures.pdf#page=101" class="filippov-ref" data-scan-pdf target="_blank" rel="noopener">Пожарский: с. 101, теоремы 13.8–13.9</a> · <a class="filippov-ref" href="../archive/files/diffeq/Экзамен/Преобразование Лапласа.pdf#page=1" data-scan-pdf>Таблица курса (формулы)</a></p>
<div class="f"><div>Пусть $F=\mathcal L\{f\}$ и $|f(t)|\le Ce^{s_0t}$ при $t\ge0$.<br>
<b>1. Смещение.</b> Для $\lambda\in\mathbb C$:
$$\mathcal L\{e^{\lambda t}f(t)\}(p)=F(p-\lambda),\qquad \operatorname{Re}p&gt;s_0+\operatorname{Re}\lambda.$$
<b>2. Запаздывание.</b> Для $a&gt;0$ берём $f_a(t)=0$ при $0\le t&lt;a$ и $f_a(t)=f(t-a)$ при $t\ge a$. Тогда
$$\mathcal L\{f_a\}(p)=e^{-pa}F(p),\qquad \operatorname{Re}p&gt;s_0.$$</div></div>
<div class="proof-idea">
<ol>
<li>Смещение: объединить $e^{\lambda t}$ с $e^{-pt}$, чтобы заменить $p$ на $p-\lambda$.</li>
<li>Запаздывание: начать интеграл с $a$, подставить $\tau=t-a$ и вынести $e^{-ap}$.</li>
</ol>
</div>
<ol class="pf"><li>Смещение: $\int_0^\infty e^{\lambda t}f(t)e^{-pt}\,dt=\int_0^\infty f(t)e^{-(p-\lambda)t}\,dt=F(p-\lambda)$.</li><li>Запаздывание: при $t&lt;a$ подынтегральная функция равна 0; замена $\tau=t-a$: $\int_a^\infty f(t-a)e^{-pt}dt=e^{-ap}\int_0^\infty f(\tau)e^{-p\tau}d\tau$.</li></ol>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="K" data-src="lec" data-t="Изображение интеграла" id="qk12" data-name="Изображение интеграла">
<header><span class="num">К12</span><h4>Изображение интеграла от оригинала</h4><span class="tags">лекция 7</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a href="https://mph1.phys.spbu.ru/~ivanov/3kypc/Files/s5_Lectures.pdf#page=101" class="filippov-ref" data-scan-pdf target="_blank" rel="noopener">Пожарский: с. 101, теорема 13.7</a> · <a class="filippov-ref" href="../archive/files/diffeq/Экзамен/Преобразование Лапласа.pdf#page=1" data-scan-pdf>Таблица курса (формулы)</a></p>
<div class="f"><div>Если $f$ локально интегрируема и экспоненциального порядка, то при $g(t)=\int_0^t f(\tau)d\tau$ и достаточно большой $\operatorname{Re}p>0$ выполняется $G(p)=F(p)/p$.</div></div>
<div class="proof-idea">
<ol>
<li>Обозначить интеграл через $g$: $g'=f$ почти всюду и $g(0)=0$. Функция $g$ локально абсолютно непрерывна и экспоненциального порядка, как и $f$.</li>
<li>Применить формулу для изображения производной: $F=pG$, значит, $G=F/p$.</li>
</ol>
</div>
<div class="proof-with-notes"><ol class="pf"><li>$g'=f$, $g(0)=0$.</li><li>По <button type="button" class="equation-ref" data-proof-note="1" aria-label="Открыть К10">К10</button>: $F=\mathcal L\{g'\}=pG$. Поэтому $G=F/p$.</li></ol><div class="proof-note-bank" hidden><section data-note="1"><h4><button type="button" class="equation-ref" data-du-note-card="К10" aria-label="Открыть карточку К10">К10: преобразование производной</button></h4><p>$\mathcal L\{g'\}=pG(p)-g(0+)$. Здесь $g(0+)=0$.</p></section></div></div>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="K" data-src="lec" data-t="Теорема о свёртке" id="qk13" data-star="1" data-name="Теорема о свёртке">
<header><span class="num">К13</span><h4>Теорема о свёртке</h4><span class="tags">лекция 8</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a href="https://mph1.phys.spbu.ru/~ivanov/3kypc/Files/s5_Lectures.pdf#page=102" class="filippov-ref" data-scan-pdf target="_blank" rel="noopener">Пожарский: с. 101–102, определение 13.10 и теорема 13.11</a> · <a class="filippov-ref" href="../archive/files/diffeq/Экзамен/Преобразование Лапласа.pdf#page=1" data-scan-pdf>Таблица курса (формулы)</a></p>
<div class="f"><div>Пусть $f$ и $g$ — оригиналы, $F(p)=\mathcal L\{f\}(p)$ и $G(p)=\mathcal L\{g\}(p)$. Определим свёртку:
$$(f*g)(t)=\int_0^t f(s)g(t-s)\,ds.$$
Тогда:
<ol><li>$f*g$ — оригинал.</li><li>$\mathcal L\{f*g\}(p)=F(p)G(p)$.</li></ol></div></div>
<div class="proof-idea">
<ol>
<li>Оценить рост свёртки.</li><li>Подставить свёртку в интеграл Лапласа и поменять порядок интегрирования.</li>
<li>Внутри заменить $x=t-s$ и разделить экспоненту на два множителя.</li>
<li>Распознать произведение $F(p)G(p)$.</li>
</ol>
</div>
<div class="proof-with-notes"><div class="pf">
<p><b>(1)</b> При $t&lt;0$ имеем $(f*g)(t)=0$, поскольку $f(s)=0$ при $s&lt;0$. Так как $f$ и $g$ — оригиналы,</p>
$$\exists C&gt;0\ \exists a\in\mathbb R\ \forall t\ge0:\quad |f(t)|\le Ce^{at},\quad |g(t)|\le Ce^{at}.$$
<p>Для $t\ge0$:</p>
$$\begin{aligned}
|(f*g)(t)|&\le\int_0^t |f(s)||g(t-s)|\,ds\\
&\le C^2\int_0^t e^{as}e^{a(t-s)}\,ds\\
&=C^2te^{at}\le C^2e^{(a+1)t}.
\end{aligned}$$
<p>Свёртка непрерывна<sup><button type="button" class="proof-footnote" data-proof-note="1" aria-label="Пояснение 1">1</button></sup>, следовательно, она является оригиналом.</p>
<p><b>(2)</b> По определению преобразования Лапласа, меняя порядок интегрирования<sup><button type="button" class="proof-footnote" data-proof-note="2" aria-label="Пояснение 2">2</button></sup>, получаем:</p>
$$\begin{aligned}
\mathcal L\{f*g\}(p)
&=\int_0^\infty\left(\int_0^t f(s)g(t-s)\,ds\right)e^{-pt}\,dt\\
&=\int_0^\infty\left(\int_s^\infty f(s)g(t-s)e^{-pt}\,dt\right)ds=\left[t=x+s\right]\\
&=\int_0^\infty\left(\int_0^\infty f(s)g(x)e^{-p(x+s)}\,dx\right)ds\\
&=\int_0^\infty f(s)e^{-ps}\,ds\cdot\int_0^\infty g(x)e^{-px}\,dx\\
&=F(p)G(p).
\end{aligned}$$</div><div class="proof-note-bank" hidden><section data-note="1"><h4>Непрерывность свёртки</h4>На любом конечном отрезке оригиналы ограничены и кусочно непрерывны, поэтому при изменении $t$ под интегралом можно перейти к пределу (по теореме о мажорируемой сходимости). При $t=0$ интеграл равен нулю.</section><section data-note="2"><h4>Изменение порядка интегрирования</h4><p>Область $0\le s\le t&lt;\infty$ можно записать как $0\le s&lt;\infty,\ s\le t&lt;\infty$. По теореме Фубини смена порядка допустима при достаточно большом $\operatorname{Re}p$, так как абсолютный двойной интеграл конечен.</p><p>После замены $x=t-s$, $dt=dx$: нижний предел $t=s$ переходит в $x=0$, а верхний остаётся бесконечностью.</p></section></div></div>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="K" data-src="lec" data-t="Дифференцирование изображения" id="qk14" data-name="Дифференцирование изображения">
<header><span class="num">К14</span><h4>Дифференцирование изображения</h4><span class="tags">лекции 7–8</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a href="https://mph1.phys.spbu.ru/~ivanov/3kypc/Files/s5_Lectures.pdf#page=100" class="filippov-ref" data-scan-pdf target="_blank" rel="noopener">Пожарский: с. 100–101, теорема 13.6</a> · <a class="filippov-ref" href="../archive/files/diffeq/Экзамен/Преобразование Лапласа.pdf#page=1" data-scan-pdf>Таблица курса (формулы)</a></p>
<div class="f"><div>Пусть $f$ — оригинал, $F(p)=\mathcal L\{f(t)\}(p)$. Тогда для любого $n\in\mathbb N$:
$$\mathcal L\{t^n f(t)\}(p)=(-1)^nF^{(n)}(p).$$</div></div>
<div class="proof-idea">
<ol>
<li>Продифференцировать $F(p)$ под знаком интеграла $n$ раз.</li>
<li>Вынести $(-1)^n$ и распознать изображение $t^nf(t)$.</li>
</ol>
</div>
<div class="proof-with-notes"><div class="pf"><p>Дифференцируя по $p$ под знаком интеграла<sup><button type="button" class="proof-footnote" data-proof-note="1" aria-label="Пояснение 1">1</button></sup>, получаем:</p>
$$\begin{aligned}
F^{(n)}(p)&=\frac{d^n}{dp^n}\left(\int_0^\infty f(t)e^{-pt}\,dt\right)\\
&=\int_0^\infty f(t)\frac{\partial^n}{\partial p^n}e^{-pt}\,dt\\
&=\int_0^\infty f(t)(-t)^n e^{-pt}\,dt.
\end{aligned}$$
Следовательно,
$$\mathcal L\{t^nf(t)\}(p)=(-1)^nF^{(n)}(p).$$</div><div class="proof-note-bank" hidden><section data-note="1"><h4>Дифференцирование под знаком интеграла</h4><p>Интеграл $F(p)$ зависит от $p$, а пределы интегрирования — нет. Поэтому при допустимости дифференцирования переносим производную по $p$ внутрь интеграла.</p><p>$f(t)$ не зависит от $p$, а $t$ при дифференцировании фиксировано. Значит, $$\frac{\partial^n}{\partial p^n}\big(f(t)e^{-pt}\big)=f(t)\frac{\partial^n}{\partial p^n}e^{-pt}=f(t)(-t)^ne^{-pt}.$$</p><p>Для оригинала это допустимо при достаточно большом $\operatorname{Re}p$.</p></section></div></div>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="K" data-src="lec" data-t="Решения линейной системы" id="qk15" data-name="Линейная система: структура решения и W(x₀)=0">
<header><span class="num">К15</span><h4>Линейная система: структура решения и $W(x_0)=0$</h4><span class="tags">лекция 9</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=70" data-scan-pdf data-scan-pdf-pages="70,73,79,80" title="Филиппов, 2-е изд., 2007 · § 9, лемма 3, кн. с. 72 (PDF с. 73) · § 9, теорема 5, кн. с. 78–79 (PDF с. 79–80) · § 9, теорема 1, кн. с. 69 (PDF с. 70)">Филиппов: § 9, теоремы 1, 5 и лемма 3</a></p>
<div class="f">
<p><b>Теорема 5.</b> Общее решение линейной неоднородной системы <button type="button" class="equation-ref" data-equation-ref="2" aria-label="Перейти к формуле (2)">(2)</button></p>
<div class="equation-target" data-equation-target="2" tabindex="-1" role="group" aria-label="Формула (2)"><div class="equation-expression">$$x'=A(t)x+f(t)$$</div><span class="equation-number" aria-hidden="true">(2)</span></div>
<p>есть сумма ее частного решения и общего решения линейной однородной системы $u'=A(t)u$, то есть</p>
<div class="equation-target" data-equation-target="12" tabindex="-1" role="group" aria-label="Формула (12)"><div class="equation-expression">$$x_{\text{общ. неодн.}}=x_{\text{частн. неодн.}}+u_{\text{общ. одн.}}.$$</div><span class="equation-number" aria-hidden="true">(12)</span></div>
<p><b>Лемма 3.</b> Если вектор-функции $x^1,\ldots,x^n$ являются решениями системы $x'=A(t)x$ с непрерывной матрицей $A(t)$, и их вронскиан $W$ равен нулю хотя бы при одном значении $t$, то эти вектор-функции линейно зависимы, и $W(t)\equiv0$.</p>
</div>
<div class="proof-idea">
<ol>
<li>Структура общего решения: по К4.</li>
<li>Вронскиан: при $W(t_0)=0$ взять нетривиальную комбинацию с нулевым начальным вектором.</li>
<li>По единственности комбинация тождественно нулевая, значит, решения зависимы.</li>
</ol>
</div>
<div class="proof-with-notes"><div class="pf">
<h5>Теорема 5</h5>
<p>Доказательство уже приведено в <button type="button" class="equation-ref" data-proof-note="1" data-k15-k4-note aria-label="Открыть сноску К4">К4 (матричный способ)</button>.</p>
<h5>Лемма 3</h5>
<p>Доказательство аналогично <button type="button" class="equation-ref" data-proof-note="2" aria-label="Открыть К7">К7</button>, но для векторных решений системы.</p>
<p>Пусть $W(t_1)=0$. Обозначим через $X(t_1)$ квадратную матрицу, столбцы которой — векторы решений $x^1(t_1),\ldots,x^n(t_1)$. По определению вронскиана (<button type="button" class="equation-ref" data-proof-note="4" aria-label="Пример вронскиана системы второго порядка">пример при n = 2</button>)</p>
$$W(t_1)=\det X(t_1)=\det[x^1(t_1)\;\cdots\;x^n(t_1)]=0.$$
<p>Определитель матрицы равен нулю, поэтому её столбцы линейно зависимы: однородная алгебраическая система $X(t_1)c=0$ имеет ненулевое решение $c=(c_1,\ldots,c_n)^{\mathsf T}$. Иными словами, существуют коэффициенты $c_1,\ldots,c_n$, не все равные нулю, такие что</p>
<div class="equation-target" data-equation-target="6" tabindex="-1" role="group" aria-label="Формула (6)"><div class="equation-expression">$$c_1x^1(t_1)+\ldots+c_nx^n(t_1)=0.$$</div><span class="equation-number" aria-hidden="true">(6)</span></div>
<p>С этими $c_1,\ldots,c_n$ рассмотрим вектор-функцию</p>
<div class="equation-target" data-equation-target="7" tabindex="-1" role="group" aria-label="Формула (7)"><div class="equation-expression">$$x(t)=c_1x^1(t)+\ldots+c_nx^n(t).$$</div><span class="equation-number" aria-hidden="true">(7)</span></div>
<p>Она является решением системы $x'=A(t)x$. В силу <button type="button" class="equation-ref" data-equation-ref="6" aria-label="Перейти к формуле (6)">(6)</button> $x(t_1)=0$. Функция $z(t)\equiv0$ удовлетворяет той же системе и начальному условию $z(t_1)=0$. По <button type="button" class="equation-ref" data-proof-note="3" aria-label="Открыть пояснение: теореме единственности (К3)">теореме единственности (К3)</button> имеем $x(t)=z(t)\equiv0$. Итак, функция <button type="button" class="equation-ref" data-equation-ref="7" aria-label="Перейти к формуле (7)">(7)</button> всюду равна нулю, и решения $x^1(t),\ldots,x^n(t)$ линейно зависимы.</p>
<p>Следовательно, при каждом $t$ столбцы матрицы Вронского линейно зависимы с теми же постоянными коэффициентами $c_i$. Поэтому</p>
$$W(t)=\det[x^1(t)\;\cdots\;x^n(t)]\equiv0.$$
</div><div class="proof-note-bank" hidden><section data-note="1"><h4><button type="button" class="equation-ref" data-du-k4-matrix aria-label="Перейти к матричному доказательству К4">К4: структура общего решения линейной неоднородной системы</button></h4><p>Пусть $\varphi'=A(t)\varphi+f(t)$ и $u'=A(t)u$. Тогда $(\varphi+u)'=A(t)(\varphi+u)+f(t)$. Обратно, для любого решения $v$ неоднородной системы разность $u=v-\varphi$ удовлетворяет $u'=A(t)u$. Поэтому $x_{\text{общ. неодн.}}=\varphi+u_{\text{общ. одн.}}$.</p></section><section data-note="2"><h4><button type="button" class="equation-ref" data-du-note-card="К7" aria-label="Открыть карточку К7">К7: вронскиан решений линейного однородного уравнения</button></h4><p>Из $W(t_0)=0$ получаем нетривиальную линейную комбинацию решений с нулевыми начальными данными. По единственности она тождественно равна нулю, поэтому решения линейно зависимы и $W(t)\equiv0$.</p></section><section data-note="3"><h4><button type="button" class="equation-ref" data-du-note-card="К3" aria-label="Открыть карточку К3">К3: единственность</button></h4><p><b>Теорема 1 (§ 9, с. 69).</b> Для линейной системы с непрерывными коэффициентами каждое начальное условие задаёт единственное решение на всём рассматриваемом интервале. Поэтому совпадение двух решений в одной точке влечёт их совпадение на интервале.</p></section><section data-note="4"><h4>Пример вронскиана системы при n = 2</h4>
<p>Пусть решения системы — два вектора</p>
$$x^1(t)=\begin{pmatrix}x_{11}(t)\\x_{21}(t)\end{pmatrix},\qquad x^2(t)=\begin{pmatrix}x_{12}(t)\\x_{22}(t)\end{pmatrix}.$$
<p>Ставим их в столбцы матрицы:</p>
$$X(t)=\begin{pmatrix}x_{11}(t)&amp;x_{12}(t)\\x_{21}(t)&amp;x_{22}(t)\end{pmatrix}.$$
<p>Вронскиан этой системы — её определитель:</p>
$$W(t)=\begin{vmatrix}x_{11}(t)&amp;x_{12}(t)\\x_{21}(t)&amp;x_{22}(t)\end{vmatrix}=x_{11}(t)x_{22}(t)-x_{12}(t)x_{21}(t).$$
<p>В отличие от вронскиана одного уравнения, здесь в столбцах уже находятся векторные решения, поэтому отдельно производные в строки не записываем.</p></section></div></div>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="K" data-src="lec" data-t="Комплексный корень → два решения" id="qk16" data-star="1" data-name="Комплексное собственное значение даёт два вещественных решения">
<header><span class="num">К16</span><h4>Комплексное собственное значение даёт два вещественных решения</h4><span class="tags">лекция 10</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=69" data-scan-pdf data-scan-pdf-pages="69,70,126,127" title="Филиппов, 2-е изд., 2007 · § 9, лемма 1, кн. с. 68–69 (PDF с. 69–70) · § 14, лемма 9 и п. 1, кн. с. 125–126 (PDF с. 126–127)">Филиппов: § 9, лемма 1; § 14, лемма 9 и п. 1</a></p>
<div class="f">
<p><b>Лемма 1, а).</b> Если матрица $A(t)$ вещественная, то вещественная и мнимая части любого комплексного решения системы $x'=A(t)x$ являются вещественными решениями этой системы.</p>
<p><b>б)</b> Пусть $A(t)$ — вещественная матрица, а $u,v,g,h$ — вещественные вектор-функции. Если $x=u+iv$ — решение системы $x'=A(t)x+f(t)$, где $f(t)=g(t)+ih(t)$, то $u$ и $v$ удовлетворяют соответственно уравнениям</p>
$$u'=A(t)u+g(t),\qquad v'=A(t)v+h(t).$$
<p><b>в)</b> Обратно, если $u$ и $v$ удовлетворяют этим двум уравнениям соответственно, то $x=u+iv$ — решение системы $x'=A(t)x+f(t)$, где $f(t)=g(t)+ih(t)$.</p>
<p><b>Лемма 9.</b> Если $\lambda_1=\alpha+\beta i$ ($\beta\ne0$) — собственное значение вещественной матрицы $A$, а $v^1=(v_1^1,\ldots,v_n^1)^{\mathsf T}$ — собственный вектор для $\lambda_1$, то $\lambda_2=\overline{\lambda_1}=\alpha-\beta i$ — собственное значение, а $v^2=\overline{v^1}=(\overline{v_1^1},\ldots,\overline{v_n^1})^{\mathsf T}$ — собственный вектор для $\lambda_2$. Для вещественных $\lambda_p$ собственный вектор можно взять вещественным.</p>
</div>
<div class="proof-idea">
<ol>
<li>В лемме 1 разделить уравнение на вещественную и мнимую части. При $g=h=0$ получаем пункт а).</li>
<li>В лемме 9 сопрячь равенство $Av=\lambda v$ и использовать вещественность $A$.</li>
</ol>
</div>
<div class="proof-with-notes"><div class="pf">
<h5>§ 9. Доказательство леммы 1</h5>
<p>Докажем б). Пусть функции $u,v,g,h$ вещественны и</p>
$$(u+iv)'=A(t)(u+iv)+g(t)+ih(t).$$
<p>Отделяя вещественную и мнимую части, получаем <button type="button" class="equation-ref" data-equation-ref="3" aria-label="Перейти к формуле (3)">(3)</button>:</p>
<div class="equation-target" data-equation-target="3" tabindex="-1" role="group" aria-label="Формула (3)"><div class="equation-expression">$$u'=A(t)u+g(t),\qquad v'=A(t)v+h(t).$$</div><span class="equation-number" aria-hidden="true">(3)</span></div>
<p>При $g=h=0$ из утверждения б) следует а). Умножая на $i$ второе уравнение в <button type="button" class="equation-ref" data-equation-ref="3" aria-label="Перейти к формуле (3)">(3)</button> и складывая с первым, получаем в).</p>
<h5>§ 14. Доказательство леммы 9</h5>
<p>Имеем $Av^1=\lambda_1v^1$. Равенство не нарушится, если в нем $\lambda_1$ и координаты вектора $v^1$ заменить сопряженными: $A\overline{v^1}=\overline{\lambda_1}\overline{v^1}$, то есть $Av^2=\lambda_2v^2$.</p>
<p>Для вещественного $\lambda_p$ координаты собственного вектора определяются из системы $(A-\lambda_pE)v=0$ с $\det(A-\lambda_pE)=0$ и вещественными коэффициентами, поэтому вектор $v$ можно взять вещественным и $v\ne0$.</p>
</div></div>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="K" data-src="lec" data-t="Задача Коши через e^{At}" id="qk17" data-star="1" data-name="Единственное решение задачи Коши" data-math-heading>
<header><span class="num">К17</span><h4>$x=e^{At}x_0$ — единственное решение задачи Коши</h4><span class="tags">лекция 11</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=70" data-scan-pdf data-scan-pdf-pages="70,140,141,178" title="Филиппов, 2-е изд., 2007 · § 15, следствия 1–2, кн. с. 140 (PDF с. 141) · § 20, кн. с. 177 (PDF с. 178) · § 9, теорема 1, кн. с. 69 (PDF с. 70) · § 15, свойство 2, кн. с. 139–140 (PDF с. 140–141)">Филиппов: § 9, теорема 1; § 15, свойство 2 и следствия 1–2; § 20, с. 177</a></p>
<div class="f">
<p><b>Теорема.</b> Для постоянной квадратной матрицы $A$ задача Коши</p>
$$x'=Ax,\qquad x(0)=x_0$$
<p>имеет единственное решение</p>
$$x(t)=e^{tA}x_0.$$
<p><b>Следствие 1.</b> Матрица $X(t)=e^{tA}$ удовлетворяет уравнению $X'=AX$ и начальному условию $X(0)=E$; она является фундаментальной матрицей системы.</p>
<p><b>Следствие 2.</b> Пусть $\psi^k(t)$ — решение системы, для которого $\psi^k(0)$ равно $k$-му столбцу единичной матрицы $E$ ($k=1,\ldots,n$). Тогда</p>
$$e^{tA}=(\psi^1(t),\ldots,\psi^n(t)).$$
</div>
<div class="proof-idea">
<ol>
<li>Проверить $(e^{tA})'=Ae^{tA}$ и $e^{0A}=E$.</li>
<li>Умножить на $x_0$: формула выполняет уравнение и начальное условие.</li>
<li>Применить теорему единственности.</li>
</ol>
</div>
<div class="proof-with-notes"><div class="pf">
<h5>1. Проверяем свойства матричной экспоненты</h5>
<p>По определению</p>
$$e^{tA}=E+tA+\frac{t^2A^2}{2!}+\ldots.$$
<p>При $t=0$ все слагаемые, кроме первого, обращаются в нуль, поэтому $e^{0A}=E$. По <button type="button" class="equation-ref" data-proof-note="2" aria-label="Открыть пояснение: К18 — производная матричной экспоненты">свойству 2 (§ 15, К18)</button>:</p>
$$\frac{d}{dt}e^{tA}=Ae^{tA}.$$
<p>Следовательно, $X=e^{tA}$ удовлетворяет $X'=AX$ и $X(0)=E$.</p>
<h5>2. Проверяем решение задачи Коши</h5>
<p>Положим $x(t)=e^{tA}x_0$. Вектор $x_0$ постоянный, поэтому</p>
$$x'(t)=(e^{tA})'x_0=Ae^{tA}x_0=Ax(t).$$
<p>Проверяем начальное условие:</p>
$$x(0)=e^{0A}x_0=Ex_0=x_0.$$
<p>Таким образом, решение существует. Так как матрица $A$ постоянна, её коэффициенты непрерывны. По <button type="button" class="equation-ref" data-proof-note="1" aria-label="Открыть теорему: К3 — единственность">теореме единственности (К3)</button> других решений с этим начальным условием нет.</p>
<h5>3. Доказываем следствия</h5>
<p>Столбцы $X$ являются решениями системы, поскольку $X'=AX$. При $t=0$ они образуют единичную матрицу, поэтому $\det X(0)=1\ne0$. Следовательно, столбцы линейно независимы и $X$ — фундаментальная матрица (следствие 1).</p>
<p>Обозначим через $e_k$ $k$-й столбец $E$. По доказанной формуле единственное решение с начальным условием $\psi^k(0)=e_k$ есть</p>
$$\psi^k(t)=e^{tA}e_k.$$
<p>Умножение матрицы на $e_k$ выбирает её $k$-й столбец. Значит, эти решения — столбцы $e^{tA}$ (следствие 2). Для произвольного начального вектора $x_0=(x_{01},\ldots,x_{0n})^{\mathsf T}$ из этого следует</p>
$$x(t)=e^{tA}x_0=\sum_{k=1}^n x_{0k}\psi^k(t).$$
</div><div class="proof-note-bank" hidden><section data-note="1"><h4><button type="button" class="equation-ref" data-du-note-card="К3" aria-label="Открыть карточку К3">К3 — единственность</button></h4><p>Для линейной системы с непрерывными коэффициентами задача Коши имеет не более одного решения. Поэтому найденное решение единственно.</p></section><section data-note="2"><h4><button type="button" class="equation-ref" data-du-note-card="К18" aria-label="Открыть карточку К18">К18 — производная матричной экспоненты</button></h4><p>При почленном дифференцировании абсолютно и равномерно сходящегося ряда (ряд производных также сходится равномерно на каждом ограниченном интервале) получаем</p>
$$A+\frac{tA^2}{1!}+\frac{t^2A^3}{2!}+\ldots=Ae^{tA}.$$
</section></div></div>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="K" data-src="lec" data-t="Обратимость e^{At}, сходимость" id="qk18" data-name="Сходимость и обратимость матричной экспоненты" data-math-heading>
<header><span class="num">К18</span><h4>Сходимость ряда $e^{At}$ и $(e^{At})^{-1}=e^{-At}$</h4><span class="tags">лекция 11</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=139" data-scan-pdf data-scan-pdf-pages="139,140,141" title="Филиппов, 2-е изд., 2007 · § 15, леммы 10–11 и свойства 1–2, кн. с. 138–140 (PDF с. 139–141)">Филиппов: § 15, леммы 10–11 и свойства 1–2</a></p>
<div class="f">
<p><b>Лемма 11.</b> Для любой квадратной матрицы $A$ и любого $t_1&gt;0$ ряд</p>
<div class="equation-target" data-equation-target="81" tabindex="-1" role="group" aria-label="Формула (81)"><div class="equation-expression">$$E+tA+\frac{t^2A^2}{2!}+\ldots+\frac{t^mA^m}{m!}+\ldots$$</div><span class="equation-number" aria-hidden="true">(81)</span></div>
<p>сходится абсолютно и равномерно в круге $|t|\le t_1$ комплексной плоскости.</p>
<p>Показательной функцией $e^A$ матрицы $A$ называется сумма ряда</p>
<div class="equation-target" data-equation-target="82" tabindex="-1" role="group" aria-label="Формула (82)"><div class="equation-expression">$$e^A=E+\frac{1}{1!}A+\frac{1}{2!}A^2+\frac{1}{3!}A^3+\ldots,$$</div><span class="equation-number" aria-hidden="true">(82)</span></div>
<p>следовательно, сумма ряда <button type="button" class="equation-ref" data-equation-ref="81" aria-label="Перейти к формуле (81)">(81)</button> равна $e^{tA}$.</p>
<h5>Свойства показательной функции матрицы</h5>
<p>$1^\circ$ Если $AB=BA$, то</p>
$$e^{A+B}=e^A e^B.$$
<p>$2^\circ$ Для постоянной квадратной матрицы $A$</p>
$$\frac{d}{dt}e^{tA}=Ae^{tA}.$$
<p><b>Следствие.</b> Матрица $e^{tA}$ обратима, причём</p>
$$(e^{tA})^{-1}=e^{-tA}.$$
</div>
<div class="proof-idea">
<ol>
<li>Оценить норму каждого члена матричного ряда членом обычного ряда экспоненты.</li>
<li>Почленно продифференцировать ряд, обосновав равномерную сходимость ряда производных.</li>
<li>Для обратной использовать коммутирование $tA$ и $-tA$: их экспоненты перемножаются в $E$.</li>
</ol>
</div>
<div class="proof-with-notes"><div class="pf">
<p>При $m\ge1$ имеем</p>
$$\left\|\frac{t^mA^m}{m!}\right\|\le\frac{t_1^m\|A\|^m}{m!}=a_m,\qquad \sum_{m=1}^\infty a_m=e^{t_1\|A\|}-1&lt;\infty,$$
<p>и доказываемое утверждение следует из <button type="button" class="equation-ref" data-proof-note="1" aria-label="Открыть пояснение: леммы 10 (§ 15)">леммы 10 (§ 15)</button>.</p>
<h5>Свойства показательной функции матрицы</h5>
<p>$1^\circ$ Если $AB=BA$, то $e^{A+B}=e^A\cdot e^B$. В самом деле</p>
<div class="equation-target" data-equation-target="83" tabindex="-1" role="group" aria-label="Формула (83)"><div class="equation-expression">$$e^Ae^B=\left(E+\frac{1}{1!}A+\frac{1}{2!}A^2+\ldots\right)\left(E+\frac{1}{1!}B+\frac{1}{2!}B^2+\ldots\right)=\sum_{k,m=0}^{\infty}c_{km}A^kB^m,$$</div><span class="equation-number" aria-hidden="true">(83)</span></div>
<div class="equation-target" data-equation-target="84" tabindex="-1" role="group" aria-label="Формула (84)"><div class="equation-expression">$$e^{A+B}=E+\frac{1}{1!}(A+B)+\frac{1}{2!}(A+B)^2+\ldots=\sum_{k,m=0}^{\infty}d_{km}A^kB^m,$$</div><span class="equation-number" aria-hidden="true">(84)</span></div>
<p>так как $(A+B)(A+B)=A^2+AB+BA+B^2=A^2+2AB+B^2$ и т. п. Если $A$ и $B$ — числа, то $e^A\cdot e^B=e^{A+B}$. Одна и та же функция не может разлагаться в два разных степенных ряда, поэтому $c_{km}=d_{km}$ для всех $k$ и $m$. Если $A$ и $B$ — матрицы, то $c_{km}$ и $d_{km}$ те же, поэтому выражения <button type="button" class="equation-ref" data-equation-ref="83" aria-label="Перейти к формуле (83)">(83)</button> и <button type="button" class="equation-ref" data-equation-ref="84" aria-label="Перейти к формуле (84)">(84)</button> также равны.</p>
<p>$2^\circ$ Имеем $\frac{d}{dt}e^{tA}=Ae^{tA}$. В самом деле, дифференцируя почленно ряд <button type="button" class="equation-ref" data-equation-ref="81" aria-label="Перейти к формуле (81)">(81)</button>, получаем</p>
$$A+\frac{t}{1!}A^2+\frac{t^2}{2!}A^3+\ldots=A\left(E+\frac{t}{1!}A+\frac{t^2}{2!}A^2+\ldots\right)=Ae^{tA}.$$
<p>Левый ряд равномерно сходится в любом круге $|t|\le t_1$, так как</p>
$$\left\|\frac{t^mA^{m+1}}{m!}\right\|\le\|A\|a_m,\qquad \sum_{m=1}^\infty \|A\|a_m&lt;\infty$$
<p>в силу оценок в лемме 11. Поэтому почленное дифференцирование законно.</p>
<h5>Обратная матрица</h5>
<p>В свойстве $1^\circ$ берем $B=-tA$ и вместо $A$ подставляем $tA$. Тогда $e^{tA}e^{-tA}=E$, то есть $(e^{tA})^{-1}=e^{-tA}$.</p>
</div><div class="proof-note-bank" hidden><section data-note="1"><h4>Лемма 10 (§ 15): равномерная сходимость</h4><p><b>Лемма 10 (§ 15, с. 138).</b> Если $\|A_{(m)}(t)\|\le a_m$ на множестве $D$ и числовой ряд $\sum_{m=1}^{\infty}a_m$ сходится, то матричный ряд $\sum_{m=1}^{\infty}A_{(m)}(t)$ сходится абсолютно и равномерно на $D$. Это признак Вейерштрасса для каждого элемента матрицы, поскольку $|(A_{(m)})_{ij}|\le\|A_{(m)}\|$.</p></section></div></div>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="K" data-src="lec" data-t="Устойчивость линейной системы" id="qk19" data-star="1" data-name="Устойчивость линейной системы по собственным значениям">
<header><span class="num">К19</span><h4>Устойчивость линейной системы по собственным значениям</h4><span class="tags">лекции 12–13</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=130" data-scan-pdf data-scan-pdf-pages="130,131,166,167" title="Филиппов, 2-е изд., 2007 · § 18, теорема 2, кн. с. 165–166 (PDF с. 166–167) · § 14, теорема 16, кн. с. 129–130 (PDF с. 130–131)">Филиппов: § 14, теорема 16; § 18, теорема 2</a></p>
<div class="f"><div class="proof-with-notes">
<p>Пусть в системе $dx/dt=Ax$ матрица $A$ имеет собственные значения $\lambda_1,\ldots,\lambda_n$.</p>
<p><b>Теорема 2.</b></p>
<ol>
<li>Если все $\operatorname{Re}\lambda_j&lt;0$, то нулевое решение асимптотически устойчиво.</li>
<li>Если все $\operatorname{Re}\lambda_j\le0$ и для тех $\lambda_j$, у которых $\operatorname{Re}\lambda_j=0$, все жордановы клетки<sup><button type="button" class="proof-footnote" data-proof-note="1" aria-label="Сноска: жорданова клетка">1</button></sup> размера $1$, то нулевое решение устойчиво.</li>
<li>Если имеется $\lambda_j$, у которого $\operatorname{Re}\lambda_j&gt;0$, или у которого $\operatorname{Re}\lambda_j=0$ и есть жорданова клетка<sup><button type="button" class="proof-footnote" data-proof-note="1" aria-label="Сноска: жорданова клетка">1</button></sup> размера $\ge2$, то нулевое решение неустойчиво.</li>
</ol>
<div class="proof-note-bank statement-note-bank" hidden><section data-note="1"><h4>Равносильное условие</h4>
<p>Для собственного значения $\lambda$ сравниваем кратность корня характеристического уравнения с числом линейно независимых собственных векторов.</p>
<ul><li>Если эти числа равны, все его жордановы клетки имеют размер $1$.</li><li>Если независимых собственных векторов меньше, чем кратность корня, есть клетка размера не менее $2$.</li></ul>
<p>Например, у обеих матриц собственное значение $0$ имеет кратность $2$:</p>
$$A=\begin{pmatrix}0&amp;0\\0&amp;0\end{pmatrix},\qquad B=\begin{pmatrix}0&amp;1\\0&amp;0\end{pmatrix}.$$
<p>У $A$ два независимых собственных вектора: условие выполняется. У $B$ только один: условие не выполняется.</p>
</section></div></div>
</div>
<div class="proof-idea">
<ol>
<li>Выписать моды жордановых клеток: многочлен на экспоненту.</li>
<li>Отрицательные вещественные части дают затухание; нулевые с клетками размера 1 дают ограниченность.</li>
<li>Ограниченность $e^{tA}$ даёт устойчивость, а её стремление к нулю — асимптотическую устойчивость.</li>
<li>Растущая мода даёт неустойчивость: её начальное значение можно сделать сколь угодно малым.</li>
</ol>
</div>
<div class="proof-with-notes"><div class="pf">
<p>По <button type="button" class="equation-ref" data-proof-note="1" aria-label="Открыть пояснение: теореме 16 § 14">теореме 16 § 14</button> любое решение имеет следующий вид в векторной записи</p>
<div class="equation-target" data-equation-target="11" tabindex="-1" role="group" aria-label="Формула (11)"><div class="equation-expression">$$x=\mathcal P_1(t)e^{\lambda_1t}+\ldots+\mathcal P_m(t)e^{\lambda_mt},$$</div><span class="equation-number" aria-hidden="true">(11)</span></div>
<p>где $\mathcal P_j(t)$ — многочлен степени не выше $k_j-1$, $k_j$ — размер наибольшей из жордановых клеток, содержащих $\lambda_j$; коэффициенты многочленов могут быть комплексными; для вещественных решений сопряжённые слагаемые объединяются. При $\lambda=\alpha+\beta i$</p>
$$\mathcal P(t)e^{\lambda t}=\mathcal P(t)e^{\alpha t}(\cos\beta t+i\sin\beta t),\qquad |\cos\beta t+i\sin\beta t|\equiv1.$$
<p>Если $\alpha&lt;0$, то $e^{\alpha t}\to0$ ($t\to\infty$) и, как известно из курса математического анализа, $\mathcal P(t)e^{\alpha t}\to0$. Поэтому в случае 1) каждое решение стремится к нулю при $t\to\infty$, значит, ограничено при $0\le t&lt;\infty$. Тогда и фундаментальная матрица $X(t)$, столбцы которой — решения, и $X(0)=E$, тоже ограничена, $\|X(t)\|\le m$ ($0\le t&lt;\infty$), и $\|X(t)\|\to0$ ($t\to\infty$). Для любого решения имеем $x(t)=X(t)x(0)$. Поэтому из $|x(0)|&lt;\delta=\varepsilon/m$ следует $|x(t)|\le\|X(t)\|\cdot|x(0)|&lt;\varepsilon$ ($0\le t&lt;\infty$), кроме того, $x(t)\to0$ при $t\to\infty$. Нулевое решение асимптотически устойчиво.</p>
<p>В случае 2) те слагаемые в <button type="button" class="equation-ref" data-equation-ref="11" aria-label="Перейти к формуле (11)">(11)</button>, в которых $\operatorname{Re}\lambda_j&lt;0$, ограничены при $0\le t&lt;\infty$, как в случае 1). Слагаемые с $\operatorname{Re}\lambda_j=0$ имеют многочлены нулевой степени, то есть константы, и тоже ограничены. Опять все решения ограничены, и в силу тех же оценок, что выше, нулевое решение устойчиво.</p>
<p>В случае 3) при наличии хотя бы одного $\lambda_j=\alpha+\beta i$ с $\alpha&gt;0$ имеется решение вида $x(t)=e^{\lambda_jt}v$, где $v$ — собственный вектор для этого $\lambda_j$. Так как $e^{\alpha t}\to\infty$ ($t\to\infty$), $|e^{i\beta t}|=1$, то это решение неограниченно при $0\le t&lt;\infty$. Если матрица $A$ вещественная и $\beta\ne0$, то решение $x(t)$ комплексное, но $\operatorname{Re}x(t)$ и $\operatorname{Im}x(t)$ — вещественные решения, из которых хотя бы одно неограниченно. Пусть $\delta&gt;0$ любое и $c=\delta/(2|x(0)|)$. Тогда для решения $x_1(t)=cx(t)$ имеем $|x_1(0)|=\delta/2$; $x_1(t)$ неограниченно при $0\le t&lt;\infty$. Нулевое решение неустойчиво.</p>
<p>Если же нет $\lambda_j$ с $\operatorname{Re}\lambda_j&gt;0$, но есть $\lambda$ с $\operatorname{Re}\lambda=0$ и жордановой клеткой размера $k\ge2$, то для блока $J=\lambda I+N$ имеем $e^{tJ}=e^{\lambda t}\sum_{j=0}^{k-1}t^jN^j/j!$. Выбирая начальный вектор $v$ с $N^{k-1}v\ne0$, получаем решение вида $y=\mathcal P(t)e^{\lambda t}$, где $\mathcal P(t)$ — многочлен степени $k-1\ge1$ со старшим коэффициентом, не равным нулю. Так как здесь $|e^{\lambda t}|=1$, то это решение неограниченно, и нулевое решение неустойчиво, как выше.</p>
</div><div class="proof-note-bank" hidden><section data-note="1"><h4>Теорема 16: жордановы клетки</h4><p><b>Используемый результат теоремы 16 (§ 14).</b> Для системы с постоянной матрицей решения строятся из экспонент $e^{\lambda t}$, умноженных на векторные многочлены; степень определяется размерами жордановых клеток. В клетке размера $k$ достигается степень $k-1$ (берём начальный вектор в конце жордановой цепочки). Именно это позволяет отличить ограниченные решения от неограниченных при $\operatorname{Re}\lambda=0$.</p></section></div></div>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="K" data-src="lec" data-t="Ляпунов по первому приближению" id="qk20" data-name="Теорема Ляпунова по первому приближению">
<header><span class="num">К20</span><h4>Теорема Ляпунова об устойчивости по первому приближению</h4><span class="tags">лекция 13 · только формулировка</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=169" data-scan-pdf data-scan-pdf-pages="169,170,171,177,178,179,180" title="Филиппов, 2-е изд., 2007 · § 20, теорема 7, кн. с. 176–179 (PDF с. 177–180) · § 19, теоремы 3–4, кн. с. 168–170 (PDF с. 169–171)">Филиппов: § 19, теоремы 3–4; § 20, теорема 7</a>. На экзамен — формулировка.</p>
<div class="f">
<p><b>Теорема 7 (об устойчивости по первому приближению).</b> Рассмотрим систему</p>
<div class="equation-target" data-equation-target="18" tabindex="-1" role="group" aria-label="Формула (18)"><div class="equation-expression">$$x'=Ax+\varphi(t,x),\qquad x\in\mathbb R^n.$$</div><span class="equation-number" aria-hidden="true">(18)</span></div>
<p>Пусть при $t\ge0$, $|x|\le\rho_0$ функция $\varphi\in C^1$, $|\varphi(t,x)|\le\gamma(x)|x|$, $\gamma(x)\to0$ ($x\to0$).</p>
<ol>
<li>Если матрица $A$ имеет все $\operatorname{Re}\lambda_j&lt;0$, то нулевое решение асимптотически устойчиво.</li>
<li>Если матрица $A$ имеет хотя бы одно $\lambda$ с $\operatorname{Re}\lambda&gt;0$, то нулевое решение неустойчиво.</li>
<li>В «критическом» случае, то есть когда $\max\operatorname{Re}\lambda_j=0$, наличие устойчивости или неустойчивости зависит не только от матрицы $A$, но и от функции $\varphi(t,x)$.</li>
</ol>
</div>
<div class="proof-idea">
<ol>
<li>Для случая $\operatorname{Re}\lambda_j&lt;0$ получить экспоненциальное затухание $e^{tA}$.</li>
<li>Взять $V(x)=\int_0^\infty\|e^{\tau A}x\|^2\,d\tau$: вдоль линейной системы $\dot V=-\|x\|^2$.</li>
<li>Показать, что нелинейный остаток не меняет знак $\dot V$ вблизи нуля, и применить теорему Ляпунова.</li>
</ol>
</div>
<div class="proof-with-notes"><div class="pf">
<p>Докажем теорему в случае, когда все $\operatorname{Re}\lambda_j&lt;0$.</p>
<p>Оценим столбцы матрицы $e^{tA}$. Эта матрица — фундаментальная для системы $y'=Ay$, ее столбцы $\psi^1(t),\ldots,\psi^n(t)$ — решения этой системы. Каждое решение имеет вид $x(t)=\sum_{j=1}^{m}\mathcal P_j(t)e^{\lambda_jt}$. Пусть $\alpha&gt;0$ такое, что все $\operatorname{Re}\lambda_j&lt;-\alpha&lt;0$. Тогда $\operatorname{Re}\lambda_j+\alpha\le-\mu&lt;0$ для всех $j$; $\mathcal P_j(t)$ — многочлен, поэтому $|\mathcal P_j(t)e^{(\lambda_j+\alpha)t}|\le|\mathcal P_j(t)/e^{\mu t}|\to0$ при $t\to\infty$, значит, $|\mathcal P_j(t)e^{(\lambda_j+\alpha)t}|\le c_j$ ($0\le t&lt;\infty$), и</p>
$$|\mathcal P_j(t)e^{\lambda_jt}|=|\mathcal P_j(t)e^{(\lambda_j+\alpha)t}|e^{-\alpha t}\le c_je^{-\alpha t}.$$
<p>Поэтому при некотором $c=\mathrm{const}$ имеем оценку</p>
<div class="equation-target" data-equation-target="19" tabindex="-1" role="group" aria-label="Формула (19)"><div class="equation-expression">$$|\psi^k(t)|\le ce^{-\alpha t}\qquad(k=1,\ldots,n).$$</div><span class="equation-number" aria-hidden="true">(19)</span></div>
<p>Функцию Ляпунова возьмем в виде</p>
<div class="equation-target" data-equation-target="20" tabindex="-1" role="group" aria-label="Формула (20)"><div class="equation-expression">$$v(x)=\int_0^\infty|e^{\tau A}x|^2\,d\tau.$$</div><span class="equation-number" aria-hidden="true">(20)</span></div>
<p>Решение системы $y'=Ay$ с начальным условием $y(0)=x=(x_1,\ldots,x_n)^{\mathsf T}$ есть</p>
$$y(t)=e^{tA}x=x_1\psi^1(t)+\ldots+x_n\psi^n(t),$$
<p>так как $\psi^k(t)$ — решение, у которого $\psi^k(0)$ есть $k$-й столбец единичной матрицы. Поэтому</p>
$$|e^{\tau A}x|^2=|y(\tau)|^2=y\cdot y=\sum_{i,j=1}^n d_{ij}(\tau)x_ix_j,\qquad d_{ij}(\tau)=\psi^i(\tau)\cdot\psi^j(\tau).$$
<p>В силу <button type="button" class="equation-ref" data-equation-ref="19" aria-label="Перейти к формуле (19)">(19)</button> $|d_{ij}(\tau)|\le c^2e^{-2\alpha\tau}$. Пользуясь этим, из <button type="button" class="equation-ref" data-equation-ref="20" aria-label="Перейти к формуле (20)">(20)</button> получаем</p>
<div class="equation-target" data-equation-target="21" tabindex="-1" role="group" aria-label="Формула (21)"><div class="equation-expression">$$v(x)=\sum_{i,j=1}^n b_{ij}x_ix_j,\qquad b_{ij}=\int_0^\infty d_{ij}(\tau)\,d\tau=b_{ji}.$$</div><span class="equation-number" aria-hidden="true">(21)</span></div>
<p>В силу оценки функций $d_{ij}(\tau)$ интегралы от них, а значит и интеграл в <button type="button" class="equation-ref" data-equation-ref="20" aria-label="Перейти к формуле (20)">(20)</button>, сходятся.</p>
<p>Найдем $dv/dt$ в силу системы $y'=Ay$. Имеем</p>
<div class="equation-target" data-equation-target="22" tabindex="-1" role="group" aria-label="Формула (22)"><div class="equation-expression">$$\left.\frac{dv(x)}{dt}\right|_{y'=Ay}=\left.\frac{dv(y(t))}{dt}\right|_{t=0}=\left.\frac{d}{dt}\int_0^\infty|e^{\tau A}y(t)|^2\,d\tau\right|_{t=0},$$</div><span class="equation-number" aria-hidden="true">(22)</span></div>
<p>где $y(t)$ — решение системы $y'=Ay$ с начальным условием $y(0)=x$, то есть $y(t)=e^{tA}x$. Подынтегральное выражение равно $|e^{\tau A}e^{tA}x|^2=|e^{(\tau+t)A}x|^2$. Переходя от $\tau$ к $s=\tau+t$, получаем, что выражение <button type="button" class="equation-ref" data-equation-ref="22" aria-label="Перейти к формуле (22)">(22)</button> равно</p>
<div class="equation-target" data-equation-target="23" tabindex="-1" role="group" aria-label="Формула (23)"><div class="equation-expression">$$\left.\frac{d}{dt}\int_t^\infty|e^{sA}x|^2\,ds\right|_{t=0}=-\left.|e^{tA}x|^2\right|_{t=0}=-|x|^2.$$</div><span class="equation-number" aria-hidden="true">(23)</span></div>
<p>Теперь найдем $dv/dt$ в силу системы <button type="button" class="equation-ref" data-equation-ref="18" aria-label="Перейти к формуле (18)">(18)</button></p>
$$\begin{aligned}
\left.\frac{dv(x)}{dt}\right|_{(18)} &amp;=(\operatorname{grad}v(x))\cdot(Ax+\varphi(t,x))\\
&amp;=(\operatorname{grad}v(x))\cdot Ax+(\operatorname{grad}v(x))\cdot\varphi(t,x).
\end{aligned}$$
<p>Первое слагаемое $(\operatorname{grad}v(x))\cdot Ax$ есть $\left.dv/dt\right|_{x'=Ax}$, значит, равно выражению <button type="button" class="equation-ref" data-equation-ref="22" aria-label="Перейти к формуле (22)">(22)</button> и <button type="button" class="equation-ref" data-equation-ref="23" aria-label="Перейти к формуле (23)">(23)</button>.</p>
<p>Оценим второе. Из <button type="button" class="equation-ref" data-equation-ref="21" aria-label="Перейти к формуле (21)">(21)</button> получаем, пользуясь неравенством Коши (§ 4) и считая $|b_{ij}|\le b$, $i,j=1,\ldots,n$,</p>
$$\frac{dv}{dx_i}=2\sum_{j=1}^n b_{ij}x_j,\qquad \left(\frac{dv}{dx_i}\right)^2\le4\sum_{j=1}^n b_{ij}^2\sum_{j=1}^n x_j^2\le4b^2n|x|^2.$$
$$|\operatorname{grad}v(x)|^2=\sum_{i=1}^n\left(\frac{dv}{dx_i}\right)^2\le4b^2n^2|x|^2,\qquad |\varphi(t,x)|\le\gamma(x)|x|.$$
<p>Поэтому</p>
$$\left.\frac{dv(x)}{dt}\right|_{(18)}\le-|x|^2+2bn|x|\cdot\gamma(x)|x|\le-\tfrac12|x|^2$$
<p>в той области, где $\gamma(x)\le1/(4bn)$. Кроме того, из <button type="button" class="equation-ref" data-equation-ref="20" aria-label="Перейти к формуле (20)">(20)</button> имеем $v(0)=0$, $v(x)&gt;0$ при $x\ne0$. Следовательно, $v(x)$ — функция Ляпунова для системы <button type="button" class="equation-ref" data-equation-ref="18" aria-label="Перейти к формуле (18)">(18)</button>, и нулевое решение асимптотически устойчиво по <button type="button" class="equation-ref" data-proof-note="1" aria-label="Открыть пояснение: теореме 4 (§ 19)">теореме 4 (§ 19)</button>.</p>
<p>Доказательство утверждения 2) (о неустойчивости) не входит в программу курса. Оно имеется, например, в [28], стр. 262–264.</p>
<p>Утверждение 3) о критических случаях подтверждается примером 10.</p>
</div><div class="proof-note-bank" hidden><section data-note="1"><h4>Теорема 4 (§ 19): критерий Ляпунова</h4><p><b>Теорема 4 (§ 19, критерий Ляпунова).</b> Если в окрестности нуля существует непрерывно дифференцируемая положительно определённая функция $v(x)$, а её производная вдоль решений удовлетворяет $\dot v\le-w(x)$ с непрерывной положительно определённой $w$, то нулевое решение асимптотически устойчиво. Здесь $w(x)=\tfrac12|x|^2$, поэтому критерий выполнен.</p></section></div></div>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="A" data-src="lec" data-t="Основные понятия" id="q1">
<header><span class="num">1</span><h4>Основные понятия. Задача Коши. Разделяющиеся переменные</h4><span class="tags">СДО №1 · лекция 1</span></header>
<details class="ans"><summary>Ответ</summary>
<p><b>ДУ порядка $n$</b>: $F(x,y,y',\dots,y^{(n)})=0$; порядок — старшая производная. Нормальный вид: $y^{(n)}=f(x,y,\dots,y^{(n-1)})$.</p>
<p><b>Решение</b> на интервале $I$ — функция $y=\varphi(x)$, $n$ раз дифференцируемая на $I$ и обращающая уравнение в тождество. Её график — <b>интегральная кривая</b>.</p>
<p><b>Общее решение</b> — семейство $y=\varphi(x,C_1,\dots,C_n)$, из которого подбором постоянных получается решение любой задачи Коши в области, где выполнены условия теоремы существования. <b>Общий интеграл</b> — то же семейство, заданное неявно: $\Phi(x,y,C_1,\dots,C_n)=0$.</p>
<p><b>Задача Коши</b> для $y'=f(x,y)$: найти решение с $y(x_0)=y_0$. Для порядка $n$ задают $y(x_0),y'(x_0),\dots,y^{(n-1)}(x_0)$.</p>
<p><b>Задачи, приводящие к ДУ</b> (пример из лекции): свободное падение $ma=-mg\Rightarrow y''=-g$, $y=-\frac{gt^2}2+C_1t+C_2$ — две постоянные у уравнения второго порядка.</p>
<p><b>Разделяющиеся переменные</b>: $y'=f(x)g(y)$. При $g(y)\ne0$: $\int\frac{dy}{g(y)}=\int f(x)\,dx+C$. Корни $g(y)=0$ дают решения $y\equiv y^*$, которые деление теряет: проверить отдельно.</p>
<p class="note">Пример неединственности из лекции: $y'=3\sqrt[3]{y^2}$, $y(2)=0$ — подходят и $y=(x-2)^3$, и $y\equiv0$, потому что $f_y=2y^{-1/3}$ разрывна при $y=0$.</p>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="A" data-src="lec" data-t="Методы первого порядка" id="q2">
<header><span class="num">2</span><h4>Методы решения уравнений первого порядка. Геометрический смысл</h4><span class="tags">СДО №2 · лекции 1–2, практика 1</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=15" data-scan-pdf data-scan-pdf-pages="15,16,17,18,19,20,21,22" title="Филиппов, 2-е изд., 2007 · § 2, методы решения уравнений первого порядка, кн. с. 14–21 (PDF с. 15–22)">Филиппов: § 2, методы решения</a></p>
<div class="scroll"><table>
<tr><th>Тип</th><th>Как узнать</th><th>Что делать</th></tr>
<tr><td>Однородное</td><td>$y'=g(y/x)$; $M,N$ однородны одной степени</td><td>$y=tx$, $y'=t+xt'$ → разделяющиеся</td></tr>
<tr><td>Приводимое к однородному</td><td>$y'=f\!\left(\frac{a_1x+b_1y+c_1}{a_2x+b_2y+c_2}\right)$</td><td>прямые пересекаются — перенос в точку пересечения; параллельны — $z=a_2x+b_2y$</td></tr>
<tr><td>Линейное</td><td>$y'+p(x)y=q(x)$</td><td>$y=Ce^{-\int p}$, затем $C\to C(x)$</td></tr>
<tr><td>Бернулли</td><td>$y'+py=qy^n$, $n\ne0,1$</td><td>$z=y^{1-n}$ → линейное; $y\equiv0$ проверить</td></tr>
<tr><td>В полных дифференциалах</td><td>$M\,dx+N\,dy=0$, $M_y=N_x$ в односвязной области при непрерывных $M,N,M_y,N_x$</td><td>$U_x=M$, $U_y=N$, ответ $U=C$</td></tr>
</table></div>
<p><b>Линейное, вывод</b>: подставив $y=C(x)e^{-\int p\,dx}$, получаем $C'e^{-\int p}=q$, откуда
$$y=e^{-\int p\,dx}\Bigl(\int q\,e^{\int p\,dx}dx+C\Bigr).$$</p>
<p><b>Геометрия</b>: уравнение $y'=f(x,y)$ задаёт в каждой точке наклон касательной $\tan\alpha=f(x,y)$ — это <b>поле направлений</b>; решение — кривая, касающаяся поля в каждой точке. <b>Изоклина</b> — линия $f(x,y)=k$, на ней наклон один и тот же; по изоклинам строят интегральные кривые от руки.</p>
<p><b>Геометрические задачи</b>: условие на касательную или нормаль записывают через $y'$. Ортогональные траектории семейства: составить ДУ семейства, заменить $y'$ на $-1/y'$, решить.</p>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="A" data-src="lec" data-star="1" data-t="Существование и единственность" id="q3">
<header><span class="num">3</span><h4>Теорема существования и единственности решения задачи Коши</h4><span class="tags">СДО №3 · лекция 3 · <b>★ доказательство целиком</b></span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=35" data-scan-pdf data-scan-pdf-pages="35,36,37,38,39,40" title="Филиппов, 2-е изд., 2007 · § 5, теорема 2 и доказательство Пикара, кн. с. 36–39 (PDF с. 37–40) · теорема 1 и лемма 3, кн. с. 34–36 (PDF с. 35–37)">Филиппов: § 5, теоремы 1–2 и лемма 3</a></p>
<h5>Теорема 2 (о существовании и единственности решения)</h5>
<p>Пусть в области $D\subset\mathbb R^{n+1}$ вектор-функция $f(t,x)$ и ее производные $\partial f_i/\partial x_j$ ($i,j=1,\ldots,n$) непрерывны. Тогда для любой точки $(t_0,x_0)\in D$ задача (11) имеет единственное решение на отрезке $I[t_0-d\le t\le t_0+d]$, где $d=r/\sqrt{m^2+1}&gt;0$, $r$ таково, что шар</p>
$$S\bigl((t-t_0)^2+|x-x_0|^2\le r^2\bigr)$$
<p>содержится в $D$; $m=\max|f|$ в $S$.</p>
<p>По теореме 1 может существовать не более одного решения задачи (11), а согласно лемме 3 достаточно доказать существование непрерывного решения интегрального уравнения (12). Приведем два из многих известных способов доказательства этого.</p>
<p class="note">Обозначения из § 5</p>
<div class="equation-target" data-equation-target="11" tabindex="-1" role="group" aria-label="Формула (11)"><div class="equation-expression">$$\frac{dx}{dt}=f(t,x),\qquad x(t_0)=x_0,$$</div><span class="equation-number" aria-hidden="true">(11)</span></div>
<div class="equation-target" data-equation-target="12" tabindex="-1" role="group" aria-label="Формула (12)"><div class="equation-expression">$$x(t)=x_0+\int_{t_0}^t f(s,x(s))\,ds.$$</div><span class="equation-number" aria-hidden="true">(12)</span></div>
<h5>Доказательство Пикара</h5>
<p>Построим последовательные приближения $x^p(t)$ ($p=0,1,2,\ldots$ — номер приближения) к решению уравнения (12). Возьмем</p>
<div class="equation-target" data-equation-target="13" tabindex="-1" role="group" aria-label="Формула (13)"><div class="equation-expression">$$\begin{aligned}
x^0(t)&amp;\equiv x_0,\\
x^p(t)&amp;=x_0+\int_{t_0}^t f(s,x^{p-1}(s))\,ds,\qquad p=1,2,\ldots.
\end{aligned}$$</div><span class="equation-number" aria-hidden="true">(13)</span></div>
<p>Покажем, что на отрезке $I$ все приближения $x^p(t)$ определены, непрерывны и $|x^p(t)-x_0|\le md$. Для $x^0(t)$ это верно. Предположим, что функция $x^{p-1}(t)$ на $I$ определена, непрерывна и $|x^{p-1}(t)-x_0|\le md$. Тогда при $s\in I$ точка $(s,x^{p-1}(s))\in S$, в (13) функция $f(s,x^{p-1}(s))$ определена, непрерывна и $|f(s,x^{p-1}(s))|\le m$. Значит, при $t\in I$ интеграл в (13) — непрерывная функция от $t$, по модулю не превосходящая $md$. Поэтому на $I$ функция $x^p(t)$ определена, непрерывна и $|x^p(t)-x_0|\le md$. По индукции это верно для всех $p=1,2,3,\ldots$.</p>
<p>Покажем, что последовательность $x^p(t)$ ($p=0,1,2,\ldots$) равномерно сходится на $I$. Это равносильно равномерной сходимости ряда</p>
<div class="equation-target" data-equation-target="14" tabindex="-1" role="group" aria-label="Формула (14)"><div class="equation-expression">$$x^0(t)+(x^1(t)-x^0(t))+(x^2(t)-x^1(t))+\ldots,$$</div><span class="equation-number" aria-hidden="true">(14)</span></div>
<p>так как его частные суммы являются функциями $x^0(t)$, $x^1(t)$, $x^2(t)$, $\ldots$. Оценим по индукции члены ряда на отрезке $I$. Из (13) получаем согласно (4)</p>
<div class="equation-target" data-equation-target="15" tabindex="-1" role="group" aria-label="Формула (15)"><div class="equation-expression">$$|x^1(t)-x^0(t)|\le m|t-t_0|.$$</div><span class="equation-number" aria-hidden="true">(15)</span></div>
<p>Покажем, что на $I$ при некотором $k$ для любого $p\ge0$</p>
<div class="equation-target" data-equation-target="16" tabindex="-1" role="group" aria-label="Формула (16)"><div class="equation-expression">$$|x^{p+1}(t)-x^p(t)|\le\frac{mk^p|t-t_0|^{p+1}}{(p+1)!}.$$</div><span class="equation-number" aria-hidden="true">(16)</span></div>
<p>Для $p=0$ это доказано в (15). Пусть это верно для $p=q-1$. Докажем, что это верно и для $p=q$. Напишем равенство (13) для $p=q$ и для $p=q+1$ и вычтем из второго равенства первое. Получим</p>
<div class="equation-target" data-equation-target="17" tabindex="-1" role="group" aria-label="Формула (17)"><div class="equation-expression">$$x^{q+1}(t)-x^q(t)=\int_{t_0}^t\bigl(f(s,x^q(s))-f(s,x^{q-1}(s))\bigr)\,ds.$$</div><span class="equation-number" aria-hidden="true">(17)</span></div>
<p>Для всех $p$ точки $(t,x^p(t))\in S$ при $t\in I$. В $S$ все $\partial f_i/\partial x_j$ непрерывны, значит, ограничены, и по лемме 1 функция $f$ в $S$ удовлетворяет условию Липшица (8). Поэтому в (17)</p>
<div class="equation-target" data-equation-target="18" tabindex="-1" role="group" aria-label="Формула (18)"><div class="equation-expression">$$|f(s,x^q(s))-f(s,x^{q-1}(s))|\le k|x^q(s)-x^{q-1}(s)|\le\frac{mk^q|s-t_0|^q}{q!}.$$</div><span class="equation-number" aria-hidden="true">(18)</span></div>
<p>Последнее неравенство вытекает из (16) при $p=q-1$. Подынтегральная функция в (17) имеет оценку (18), поэтому в силу (3) при $t\in I$</p>
$$|x^{q+1}(t)-x^q(t)|\le\left|\int_{t_0}^t\frac{mk^q|s-t_0|^q}{q!}\,ds\right|=\frac{mk^q|t-t_0|^{q+1}}{(q+1)!}.$$
<p>Значит, неравенство (16) верно и при $p=q$. По индукции оно верно для всех $p=0,1,2,\ldots$. Таким образом, члены ряда (14), кроме первого члена, при $|t-t_0|\le d$ по модулю не больше членов числового ряда $a_0+a_1+a_2+\ldots$, где $a_{p+1}=mk^pd^{p+1}/(p+1)!$.</p>
<p>Каждая координата $u_i^{p+1}(t)$ вектора $x^{p+1}(t)-x^p(t)$ не больше его длины, поэтому тоже имеет оценку (16), то есть</p>
$$|u_i^{p+1}(t)|\le a_{p+1}=\frac{mk^pd^{p+1}}{(p+1)!}\qquad(|t-t_0|\le d,\ i=1,\ldots,n).$$
<p>Ряд $\sum a_{p+1}$ сходится по признаку Даламбера, так как</p>
$$\lim_{p\to\infty}\frac{a_{p+1}}{a_p}=\lim_{p\to\infty}\frac{kd}{p+1}=0&lt;1.$$
<p>Следовательно, для каждого $i$ ряд $u_i^0+u_i^1+u_i^2+\ldots$ из $i$-х координат ряда (14) сходится абсолютно и равномерно на отрезке $I$ по признаку Вейерштрасса. А так как члены ряда — непрерывные функции, то его сумма — тоже. Значит, и векторный ряд (14) на отрезке $I$ равномерно сходится к непрерывной вектор-функции, которую обозначим $x(t)$. То есть последовательность приближений $x^p(t)$, $p=0,1,2,\ldots$, на $I$ равномерно сходится к $x(t)$.</p>
<p>Покажем, что $x(t)$ удовлетворяет интегральному уравнению (12). Для этого перейдем к пределу в равенстве (13). Разность правых частей равенств (13) и (12) имеет в силу (8) оценку</p>
$$\left|\int_{t_0}^t\bigl(f(s,x^{p-1}(s))-f(s,x(s))\bigr)\,ds\right|\le\left|\int_{t_0}^t k|x^{p-1}(s)-x(s)|\,ds\right|.$$
<p>При $p\to\infty$ подынтегральная функция на $I$ равномерно стремится к нулю. Тогда интеграл стремится к нулю, и правая часть (13) стремится к правой части (12). Левая часть тоже. Значит, предельная функция $x(t)$ на отрезке $I$ удовлетворяет уравнению (12). По лемме 3 она является решением задачи (11). Существование решения доказано. Единственность доказана в теореме 1.</p>
<p class="note">Пример из лекции: $y'=x^2+y^2$, $y(0)=0$: $y_1=x^3/3$, $y_2=x^3/3+x^7/63$.</p>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="A" data-src="out" data-t="Непродолжаемые решения" id="q4">
<header><span class="num">4</span><h4>Глобальная единственность. Непродолжаемые решения</h4><span class="tags">СДО №4 · <b>вне конспектов</b>: на лекции 3 только идея продолжения</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=35" data-scan-pdf data-scan-pdf-pages="35,36,48,49,50" title="Филиппов, 2-е изд., 2007 · § 5, теорема 1, кн. с. 34–35 (PDF с. 35–36) · § 6, понятие продолжения, теорема 4 и следствие, кн. с. 47–49 (PDF с. 48–50)">Филиппов: § 5, теорема 1; § 6, теорема 4 и следствие</a></p>
<div data-book-card="К3"></div>
<p><b>Продолжение.</b> Решение на $J\supset I$ — продолжение решения на $I$, если на $I$ они совпадают. <b>Непродолжаемое</b> (максимальное) решение не имеет продолжения на больший интервал.</p>
<p><b>Следствие единственности.</b> При тех же условиях для каждой точки $(x_0,y_0)\in D$ существует единственное непродолжаемое решение; любое другое решение этой задачи — его сужение. <i>Идея:</i> объединить все решения задачи — по глобальной единственности они согласованы.</p>
<p><b>Поведение у концов интервала (следствие локальной теоремы).</b> Если непродолжаемое решение определено на $(\alpha,\beta)$, то у каждого конца интервала график окончательно покидает любой компакт $K\subset D$. Иначе нашлась бы последовательность точек графика в $K$, стремящихся к концу интервала. На $K$ можно выбрать общий положительный шаг локального существования по теореме 2, а единственность позволила бы продолжить решение за этот конец.</p>
<p class="note">Пример: $y'=y^2$, $y(0)=1$. Здесь $D=\mathbb R^2$, но решение $y=\frac1{1-x}$ непродолжаемо на $(-\infty,1)$: при $x\to1$ оно уходит в бесконечность.</p>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="A" data-src="lec" data-t="Нормальная система" id="q5">
<header><span class="num">5</span><h4>Нормальная система. Теоремы существования и единственности. Следствия для уравнения порядка $n$</h4><span class="tags">СДО №5 · лекции 4 и 9</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=35" data-scan-pdf data-scan-pdf-pages="35,36,37,38,39,40,43,44" title="Филиппов, 2-е изд., 2007 · § 5, теоремы 1–2, кн. с. 34–39 (PDF с. 35–40) · § 5, теорема 3, кн. с. 42–43 (PDF с. 43–44)">Филиппов: § 5, теоремы 1–3</a></p>
<p><b>Нормальная система</b>: $y_i'=f_i(x,y_1,\dots,y_n)$, $i=1..n$, или $\mathbf y'=\mathbf f(x,\mathbf y)$. Задача Коши: $\mathbf y(x_0)=\mathbf y^0$ — $n$ чисел.</p>
<div data-book-card="К3"></div>
<h5>Теорема 3 (о существовании и единственности решения для уравнения $n$-го порядка)</h5>
<p>Дано уравнение с начальными условиями</p>
<div class="equation-target" data-equation-target="23" tabindex="-1" role="group" aria-label="Формула (23)"><div class="equation-expression">$$y^{(n)}=f(t,y,y',\ldots,y^{(n-1)}),$$</div><span class="equation-number" aria-hidden="true">(23)</span></div>
<div class="equation-target" data-equation-target="24" tabindex="-1" role="group" aria-label="Формула (24)"><div class="equation-expression">$$y(t_0)=y_0,\qquad y'(t_0)=y'_0,\qquad\ldots,\qquad y^{(n-1)}(t_0)=y_0^{(n-1)}.$$</div><span class="equation-number" aria-hidden="true">(24)</span></div>
<p>Пусть в области $D\subset\mathbb R^{n+1}$ функция $f$ непрерывна по совокупности всех своих аргументов, имеет непрерывные частные производные 1-го порядка по $y,y',\ldots,y^{(n-1)}$ и начальная точка $(t_0,y_0,y'_0,\ldots,y_0^{(n-1)})$ лежит внутри $D$. Тогда на некотором отрезке $t_0-d\le t\le t_0+d$ ($d&gt;0$) существует единственное решение задачи (23), (24).</p>
<p><b>Доказательство.</b> Переходим от уравнения (23) к системе уравнений с помощью введения новых переменных</p>
<div class="equation-target" data-equation-target="25" tabindex="-1" role="group" aria-label="Формула (25)"><div class="equation-expression">$$x_1=y,\quad x_2=y',\quad x_3=y'',\quad\ldots,\quad x_{n-1}=y^{(n-2)},\quad x_n=y^{(n-1)}.$$</div><span class="equation-number" aria-hidden="true">(25)</span></div>
<p>Из этих равенств получаем первые $n-1$ уравнений следующей системы, а $n$-е уравнение получаем из (23) с учетом замены (25) и того, что $y^{(n)}=x'_n$.</p>
<div class="equation-target" data-equation-target="26" tabindex="-1" role="group" aria-label="Формула (26)"><div class="equation-expression">$$x'_1=x_2,\quad x'_2=x_3,\quad\ldots,\quad x'_{n-1}=x_n,\quad x'_n=f(t,x_1,\ldots,x_n).$$</div><span class="equation-number" aria-hidden="true">(26)</span></div>
<p>Из (24) и (25) получаем начальные условия для системы (26)</p>
<div class="equation-target" data-equation-target="27" tabindex="-1" role="group" aria-label="Формула (27)"><div class="equation-expression">$$x_1(t_0)=y_0,\quad x_2(t_0)=y'_0,\quad\ldots,\quad x_n(t_0)=y_0^{(n-1)}.$$</div><span class="equation-number" aria-hidden="true">(27)</span></div>
<p>Таким образом, каждое решение уравнения (23) с помощью замены (25) переходит в решение системы (26). Обратно, для каждого решения системы (26) в силу замены (25) у функции $y=x_1$ существует $y^{(n)}=x'_n=f(t,y,y',\ldots,y^{(n-1)})$. Соответствие между начальными условиями (24) и (27) очевидно.</p>
<p>Если задача (23), (24) удовлетворяет условиям доказываемой теоремы, то задача (26), (27) удовлетворяет условиям теоремы 2 и поэтому имеет единственное решение $x_1(t),\ldots,x_n(t)$ ($t_0-d\le t\le t_0+d$). Первая координата $x_1(t)$ этого решения в силу доказанного является решением задачи (23), (24).</p>
<p>Наоборот, нормальную систему дифференцированием и исключением неизвестных обычно сводят к одному уравнению порядка $n$ (лекция 9) — так решают задачу 2 билета.</p>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="A" data-src="lec" data-t="Понижение порядка" id="q6">
<header><span class="num">6</span><h4>Методы понижения порядка</h4><span class="tags">СДО №6 · лекция 4</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=23" data-scan-pdf data-scan-pdf-pages="23,24,25,26,27" title="Филиппов, 2-е изд., 2007 · § 3, методы понижения порядка, кн. с. 22–26 (PDF с. 23–27)">Филиппов: § 3, понижение порядка</a></p>
<div class="scroll"><table>
<tr><th>Вид</th><th>Замена</th><th>Новый порядок</th></tr>
<tr><td>$y^{(n)}=f(x)$</td><td>интегрировать $n$ раз</td><td>—</td></tr>
<tr><td>Нет $y,\dots,y^{(k-1)}$: $F(x,y^{(k)},\dots,y^{(n)})=0$</td><td>$p(x)=y^{(k)}$</td><td>$n-k$</td></tr>
<tr><td>Нет $x$: $F(y,y',\dots,y^{(n)})=0$</td><td>$y'=p(y)$, $y''=p\,\frac{dp}{dy}$</td><td>$n-1$</td></tr>
</table></div>
<p><b>Вывод</b>: $y''=\frac{d}{dx}p(y(x))=\frac{dp}{dy}\cdot y'=p\frac{dp}{dy}$ по правилу цепочки.</p>
<p>После решения уравнения для $p$ возвращаются к $y$: в первом случае $k$ интегрирований, во втором — решить $y'=p(y)$ с разделением переменных.</p>
<p class="note">Из журнала ошибок (№2875): при делении на $p$ теряется $p=0$, т. е. $y\equiv\text{const}$; проверить отдельно.</p>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="B" data-src="mix" data-t="Линейное уравнение, оператор" id="q7">
<header><span class="num">7</span><h4>Линейное уравнение порядка $n$. Продолжение решений. Линейный оператор</h4><span class="tags">СДО №7 · лекция 5; теорема о продолжении — <b>вне конспектов</b></span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=51" data-scan-pdf data-scan-pdf-pages="51,52,70,71,82,83" title="Филиппов, 2-е изд., 2007 · § 6, теорема 5, кн. с. 50–51 (PDF с. 51–52) · § 9, теорема 1, кн. с. 69–70 (PDF с. 70–71) · § 10, п. 1, кн. с. 81–82 (PDF с. 82–83)">Филиппов: § 6, теорема 5; § 9, теорема 1; § 10, п. 1</a></p>
<p>Рассмотрим $Ly=a_0(t)y^{(n)}+a_1(t)y^{(n-1)}+\cdots+a_n(t)y=f(t)$ на $(a,b)$, где все коэффициенты и $f$ непрерывны, а $a_0(t)\ne0$. Оператор $L$ линеен, поэтому линейная комбинация решений $Ly=0$ также решает однородное уравнение.</p>
<h5>§ 9. Теорема 1</h5>
<p>При любом начальном условии $x(t_0)=x_0$ система (2) имеет единственное решение. Все ее решения продолжаются на весь интервал $(\alpha,\beta)$.</p>
<p><b>Доказательство.</b> Если $x_0$ и $f(t)$ вещественны, то по теореме 2 § 5 задача</p>
<div class="equation-target" data-equation-target="4" tabindex="-1" role="group" aria-label="Формула (4)"><div class="equation-expression">$$x'=A(t)x+f(t),\qquad x(t_0)=x_0,$$</div><span class="equation-number" aria-hidden="true">(4)</span></div>
<p>имеет единственное решение. Так как функции $a(t)=\|A(t)\|$ и $b(t)=|f(t)|$ непрерывны, $|A(t)x+f(t)|\le a(t)|x|+b(t)$, то по теореме 5 § 6 каждое вещественное решение системы (4) продолжается на интервал $(\alpha,\beta)$.</p>
<p>Если же $x_0=u_0+iv_0$, $f(t)=g(t)+ih(t)$, то, по доказанному, системы (3) с $u(t_0)=u_0$, $v(t_0)=v_0$ имеют решения на интервале $(\alpha,\beta)$. Тогда $x=u+iv$ при $\alpha&lt;t&lt;\beta$ — решение задачи (4). Если $y=u^*+iv^*$ — другое решение этой задачи, то $u-u^*$ и $v-v^*$ — вещественные решения задачи $z'=A(t)z$, $z(t_0)=0$. Но $z(t)\equiv0$ тоже решение, а других вещественных решений нет по доказанному. Значит, $u=u^*$, $v=v^*$ и $x=y$.</p>
<h5>§ 10. Уравнение порядка $n$</h5>
<p>Так как система (16) линейна и функции $a_i/a_0$ и $f/a_0$ непрерывны при $\alpha&lt;t&lt;\beta$, то система (16) обладает свойствами, рассмотренными в § 9. В частности, каждое решение уравнения (14) может быть продолжено на интервал $(\alpha,\beta)$, и при любых начальных условиях для $t_0\in(\alpha,\beta)$</p>
<div class="equation-target" data-equation-target="17" tabindex="-1" role="group" aria-label="Формула (17)"><div class="equation-expression">$$y(t_0)=y_0,\quad y'(t_0)=y'_0,\quad\ldots,\quad y^{(n-1)}(t_0)=y_0^{(n-1)},$$</div><span class="equation-number" aria-hidden="true">(17)</span></div>
<p>уравнение (14) на интервале $(\alpha,\beta)$ имеет единственное решение.</p>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="B" data-src="lec" data-star="1" data-t="Вронскиан, ФСР" id="q8">
<header><span class="num">8</span><h4>Определитель Вронского. Формула Лиувилля. ФСР и общее решение однородного уравнения</h4><span class="tags">СДО №8 · лекции 5–6 · <b>★ доказательство целиком</b></span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=73" data-scan-pdf data-scan-pdf-pages="73,74,75,76,77,78,79,85,86,87" title="Филиппов, 2-е изд., 2007 · § 10, теорема 6, п. 2 и формулы (23)–(24), кн. с. 84–86 (PDF с. 85–87) · § 9, леммы 2–3 и теоремы 2, 4, кн. с. 72–78 (PDF с. 73–79)">Филиппов: § 9, леммы 2–3 и теоремы 2, 4; § 10, теорема 6 и формулы (23)–(24)</a></p>
<div data-book-card="К6"></div>
<div data-book-card="К7"></div>
<div data-book-card="К8"></div>
<div data-book-card="К5"></div>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="B" data-src="lec" data-star="1" data-t="Неоднородное, вариация" id="q9">
<header><span class="num">9</span><h4>Неоднородное уравнение: структура решения, суперпозиция, вариация постоянных</h4><span class="tags">СДО №9 · лекция 5 · <b>★ доказательство целиком</b></span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=89" data-scan-pdf data-scan-pdf-pages="89,90,91" title="Филиппов, 2-е изд., 2007 · § 10, теорема 7, кн. с. 88–89 (PDF с. 89–90) · вариация постоянных, формула (30), кн. с. 89–90 (PDF с. 90–91)">Филиппов: § 10, теорема 7 и формула (30)</a></p>
<div data-book-card="К4"></div>
<h5>Суперпозиция</h5>
<p>Если $L[u]=f_1$, $L[v]=f_2$, то $L[u+v]=f_1+f_2$. Сложную правую часть разбивают на слагаемые и ищут частные решения по отдельности.</p>
<h5>Вариация постоянных, $n=2$</h5>
<p>Уравнение сначала делим на коэффициент при $y''$: $y''+p(x)y'+q(x)y=f(x)$. Ищем $y=C_1(x)y_1+C_2(x)y_2$.</p>
<p>$y'=C_1y_1'+C_2y_2'+\underbrace{(C_1'y_1+C_2'y_2)}_{=0\ \text{требуем}}$ — так в $y''$ не появятся $C''$. Тогда $y''=C_1y_1''+C_2y_2''+C_1'y_1'+C_2'y_2'$. Подставляем: слагаемые с $C_1,C_2$ дают $C_1L[y_1]+C_2L[y_2]=0$, остаётся
$$\begin{cases}C_1'y_1+C_2'y_2=0,\\ C_1'y_1'+C_2'y_2'=f(x).\end{cases}$$
Определитель — $W\ne0$, по Крамеру $C_1'=-\frac{y_2f}{W}$, $C_2'=\frac{y_1f}{W}$. Интегрируем; постоянные интегрирования дают $y_{\text{оо}}$.</p>
<p>Для порядка $n$ у Филиппова эта система получается из вариации постоянных в нормальной системе для $(y,y',\ldots,y^{(n-1)})^{\mathsf T}$. Первые $n-1$ уравнений имеют вид $\sum C_i'y_i^{(k)}=0$, $k=0..n-2$, последнее $\sum C_i'y_i^{(n-1)}=f$.</p>
<p class="note">Из журнала (№2974): в правой части системы стоит $f$ <b>после</b> деления на коэффициент при $y''$.</p>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="B" data-src="mix" data-t="Постоянные коэффициенты" id="q10">
<header><span class="num">10</span><h4>Однородные уравнения с постоянными коэффициентами. Комплексные решения, комплексная экспонента</h4><span class="tags">СДО №10 · лекция 6; свойства экспоненты — общие знания</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=93" data-scan-pdf data-scan-pdf-pages="93,94,95,96,97,98,99" title="Филиппов, 2-е изд., 2007 · § 11, п. 1 и теорема 8, кн. с. 92–98 (PDF с. 93–99)">Филиппов: § 11, п. 1 и теорема 8</a></p>
<p>$L[y]=y^{(n)}+a_1y^{(n-1)}+\dots+a_ny$, $a_i\in\mathbb R$; <b>характеристический многочлен</b> $P(\lambda)=\lambda^n+a_1\lambda^{n-1}+\dots+a_n$. Так как $(e^{\lambda x})^{(k)}=\lambda^ke^{\lambda x}$,
$$L[e^{\lambda x}]=P(\lambda)e^{\lambda x},$$
и $e^{\lambda x}$ — решение тогда и только тогда, когда $P(\lambda)=0$.</p>
<p><b>Комплексные функции</b> $z(x)=u(x)+iv(x)$: производная $z'=u'+iv'$, правила те же, что для вещественных.</p>
<p><b>Комплексная экспонента</b>: $e^{(\alpha+i\beta)x}=e^{\alpha x}(\cos\beta x+i\sin\beta x)$. Свойства: $e^{\lambda_1x}e^{\lambda_2x}=e^{(\lambda_1+\lambda_2)x}$, $(e^{\lambda x})'=\lambda e^{\lambda x}$ для комплексного $\lambda$ (проверяется дифференцированием $e^{\alpha x}\cos\beta x$ и $e^{\alpha x}\sin\beta x$).</p>
<p><b>Вещественные решения из комплексных.</b> Если коэффициенты вещественны и $L[u+iv]=0$, то $L[u]+iL[v]=0$, а $L[u],L[v]$ вещественны — оба равны нулю.</p>
<p><b>Случай $n=2$</b> (лекция 6): различные вещественные $\lambda_{1,2}$ — $C_1e^{\lambda_1x}+C_2e^{\lambda_2x}$; $\alpha\pm i\beta$ — $e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$; кратный $\lambda$ — $(C_1+C_2x)e^{\lambda x}$.</p>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="B" data-src="out" data-t="L на x^m e^{λx}" id="q11">
<header><span class="num">11</span><h4>Действие оператора на $x^me^{\lambda x}$. Все комплексные решения</h4><span class="tags">СДО №11 · <b>вне конспектов</b>: лекция 6 только начинает этот случай</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=96" data-scan-pdf data-scan-pdf-pages="96,97,98,99" title="Филиппов, 2-е изд., 2007 · § 11, формула (36), лемма 6 и теорема 8, кн. с. 95–98 (PDF с. 96–99)">Филиппов: § 11, лемма 6 и теорема 8</a></p>
<p>Выясним, во что обращается левая часть $L(y)$ уравнения (31) при подстановке $y=t^se^{\gamma t}$, где $s\ge0$ целое.</p>
<p><b>Лемма 6.</b> Если $\lambda=\gamma$ — не корень уравнения (32), то пусть $k=0$, а если $\lambda=\gamma$ — корень, то $k$ — его кратность. Тогда (здесь $L(y)$ — левая часть уравнения (31))</p>
<div class="equation-target" data-equation-target="35" tabindex="-1" role="group" aria-label="Формула (35)"><div class="equation-expression">$$L(t^se^{\gamma t})=\begin{cases}
0,&amp;\text{если } s\le k-1,\\
(d_0t^m+d_1t^{m-1}+\ldots+d_m)e^{\gamma t},&amp;\text{если }s\ge k,\quad m=s-k,\quad d_0\ne0.
\end{cases}$$</div><span class="equation-number" aria-hidden="true">(35)</span></div>
<p><b>Доказательство ([39]).</b> Обозначая $\partial^s\varphi/\partial\gamma^s=\varphi_\gamma^{(s)}$, имеем для целых $s\ge0$</p>
$$(t^se^{\gamma t})_t^{(p)}=((e^{\gamma t})_\gamma^{(s)})_t^{(p)}=((e^{\gamma t})_t^{(p)})_\gamma^{(s)}=(\gamma^pe^{\gamma t})_\gamma^{(s)}.$$
<p>Умножая левую и правую части на $a_{n-p}$ и суммируя по $p$ от $0$ до $n$, получаем</p>
$$a_0(t^se^{\gamma t})_t^{(n)}+\ldots+a_n(t^se^{\gamma t})=\bigl((a_0\gamma^n+\ldots+a_n)e^{\gamma t}\bigr)_\gamma^{(s)},$$
<p>то есть</p>
$$L(t^se^{\gamma t})=(M(\gamma)e^{\gamma t})_\gamma^{(s)}.$$
<p>Дифференцируя произведение по правилу Лейбница, находим</p>
<div class="equation-target" data-equation-target="36" tabindex="-1" role="group" aria-label="Формула (36)"><div class="equation-expression">$$L(t^se^{\gamma t})=e^{\gamma t}\left[t^s M(\gamma)+C_s^1t^{s-1}M'(\gamma)+\ldots+C_s^{s-1}t^1M^{(s-1)}(\gamma)+C_s^st^0M^{(s)}(\gamma)\right].$$</div><span class="equation-number" aria-hidden="true">(36)</span></div>
<p>Если $\lambda=\gamma$ — корень многочлена $M(\lambda)$ кратности $k$, то $M(\gamma)=M'(\gamma)=\ldots=M^{(k-1)}(\gamma)=0$, $M^{(k)}(\gamma)\ne0$. Тогда для всех $s\le k-1$ сумма в (36) равна нулю.</p>
<p>Если же $\lambda=\gamma$ не корень или корень кратности $k\le s$, то $M^{(k)}(\gamma)\ne0$ и в сумме (36) высшая степень $t$ содержится в члене $\binom{s}{k}t^{s-k}M^{(k)}(\gamma)$. Это дает в (35) старший член $d_0t^m$, где $d_0\ne0$, $m=s-k$.</p>
<h5>Теорема 8</h5>
<p>Для каждого корня $\lambda$ кратности $k\ge1$ многочлена $M(\lambda)$ функции</p>
<div class="equation-target" data-equation-target="37" tabindex="-1" role="group" aria-label="Формула (37)"><div class="equation-expression">$$e^{\lambda t},\quad te^{\lambda t},\quad\ldots,\quad t^{k-1}e^{\lambda t}$$</div><span class="equation-number" aria-hidden="true">(37)</span></div>
<p>являются решениями уравнения (31). Написав такие функции для всех корней характеристического многочлена $M(\lambda)$, получаем фундаментальную систему решений уравнения (31).</p>
<p><b>Доказательство.</b> В силу леммы 6 такие функции являются решениями. Для каждого корня многочлена $M(\lambda)$ число таких решений равно кратности корня. Так как сумма кратностей всех корней равна $n$, то всего имеем $n$ решений вида $t^se^{\lambda t}$. Покажем, что эти $n$ решений линейно независимы на любом интервале $\alpha&lt;t&lt;\beta$.</p>
<p>Предположим противное. Тогда найдутся такие числа, из которых хоть одно не равно нулю, что умножив наши решения на эти числа, сложив и вынеся одинаковые $e^{\lambda t}$ за скобки, получим</p>
<div class="equation-target" data-equation-target="38" tabindex="-1" role="group" aria-label="Формула (38)"><div class="equation-expression">$$p_1(t)e^{\lambda_1t}+\ldots+p_m(t)e^{\lambda_mt}\equiv0\quad(\alpha&lt;t&lt;\beta),$$</div><span class="equation-number" aria-hidden="true">(38)</span></div>
<p>где числа $\lambda_1,\ldots,\lambda_m$ все различны, $p_1,\ldots,p_m$ — алгебраические многочлены. Пусть нумерация такова, что многочлен $p_m$ содержит ненулевой коэффициент.</p>
<p>Чтобы упростить равенство (38), делим его на $e^{\lambda_1t}$. Получаем</p>
$$p_1(t)+p_2(t)e^{(\lambda_2-\lambda_1)t}+\ldots+p_m(t)e^{(\lambda_m-\lambda_1)t}=0.$$
<p>Дифференцируем обе части равенства по $t$ на один раз больше, чем степень многочлена $p_1(t)$. Первый член суммы исчезает, а в остальных многочлены заменятся другими тех же степеней. (В самом деле, пусть $a\ne0$. Тогда</p>
$$[(at^s+bt^{s-1}+\ldots)e^{\gamma t}]'=(\gamma at^s+sat^{s-1}+\gamma bt^{s-1}+\ldots)e^{\gamma t};$$
<p>точками обозначены члены низших степеней. Так как во всех членах $\gamma=\lambda_i-\lambda_1\ne0$ ($i=2,\ldots,m$), то степень многочлена сохраняется.)</p>
<p>Получается равенство, подобное (38), но содержащее на один член меньше. С ним поступаем так же, как с (38). Продолжаем так до тех пор, пока не получим равенство с одним членом $r_m(t)e^{(\lambda_m-\lambda_{m-1})t}=0$. Многочлен $r_m(t)$ той же степени, что $p_m(t)$, значит, он содержит ненулевой коэффициент. Поэтому $r_m(t)\not\equiv0$ на интервале $\alpha&lt;t&lt;\beta$, и последнее равенство невозможно. Следовательно, найденные $n$ решений линейно независимы и образуют фундаментальную систему.</p>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="B" data-src="mix" data-t="Квазимногочлен справа" id="q12">
<header><span class="num">12</span><h4>Вещественные решения. Квазимногочлен в правой части</h4><span class="tags">СДО №12 · лекция 7 (резонанс), практика 1 §6; теорема — <b>вне конспектов</b></span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=98" data-scan-pdf data-scan-pdf-pages="98,99,100,101,102,103" title="Филиппов, 2-е изд., 2007 · § 11, вещественная ФСР после теоремы 8, кн. с. 97–98 (PDF с. 98–99) · теорема 9, кн. с. 99–100 (PDF с. 100–101) · вещественная правая часть, кн. с. 101–102 (PDF с. 102–103)">Филиппов: § 11, ФСР, теорема 9 и вещественная правая часть</a></p>
<p><b>Вещественная ФСР.</b> Комплексные корни идут парами $\alpha\pm i\beta$. Паре кратности $r$ вместо $x^me^{(\alpha\pm i\beta)x}$ берут их вещественные и мнимые части:
$$x^me^{\alpha x}\cos\beta x,\quad x^me^{\alpha x}\sin\beta x,\qquad m=0..r-1.$$
Вещественному корню $\lambda$ кратности $r$ — $x^me^{\lambda x}$. Всего снова $n$ функций.</p>
<h5>Теорема 9</h5>
<p>В случае (40) имеется частное решение вида</p>
<div class="equation-target" data-equation-target="41" tabindex="-1" role="group" aria-label="Формула (41)"><div class="equation-expression">$$y=t^k(q_0t^m+q_1t^{m-1}+\ldots+q_m)e^{\gamma t},$$</div><span class="equation-number" aria-hidden="true">(41)</span></div>
<p>где $k=0$, если $\gamma$ — не корень характеристического уравнения (32), и $k$ равно кратности корня $\gamma$, если $\gamma$ — корень.</p>
<p class="note">Правая часть уравнения (39) в случае (40) имеет вид $f(t)=p(t)e^{\gamma t}$, где $p(t)=b_0t^m+b_1t^{m-1}+\ldots+b_m$, $m\ge0$ целое.</p>
<p><b>Доказательство.</b> Взяв $y_1=q_0t^{m+k}e^{\gamma t}$, имеем по лемме 6</p>
$$L(y_1)=(q_0d_0t^m+r(t))e^{\gamma t},\qquad d_0\ne0.$$
<p>Если $m=0$, то $r(t)=0$, а если $m\ge1$, то $r(t)$ — многочлен степени не больше $m-1$. Чтобы получить $b_0t^m$, возьмем $q_0=b_0/d_0$. Тогда в случае $m=0$ имеем решение $y_1=q_0t^ke^{\gamma t}$.</p>
<p>Пусть $m\ge1$. Предположим, что теорема верна, когда в (40) степень многочлена ниже $m$, то есть $b_0=0$, и докажем, что она верна и при $b_0\ne0$.</p>
<p>В левой части (39) полагаем $y=y_1+z$, $y_1$ то же, что выше. Получаем</p>
$$L(y)=L(y_1)+L(z)=(b_0t^m+r(t))e^{\gamma t}+L(z).$$
<p>Надо, чтобы это равнялось (40), то есть $(b_0t^m+p_1(t))e^{\gamma t}$, где $p_1(t)$ — многочлен степени $m-1$. Следовательно,</p>
<div class="equation-target" data-equation-target="42" tabindex="-1" role="group" aria-label="Формула (42)"><div class="equation-expression">$$L(z)=(p_1(t)-r(t))e^{\gamma t}.$$</div><span class="equation-number" aria-hidden="true">(42)</span></div>
<p>Здесь $p_1(t)-r(t)$ — многочлен степени ниже $m$. По предположению индукции, уравнение (42) имеет частное решение вида $z=t^kq^*(t)e^{\gamma t}$, $q^*(t)$ — многочлен степени ниже $m$. Поэтому, как и требуется,</p>
$$y=y_1+z=t^k(b_0d_0^{-1}t^m+q^*(t))e^{\gamma t}.$$
<h5>Замечание. Вещественная правая часть</h5>
<p>Если в уравнении (39) коэффициенты вещественны и</p>
<div class="equation-target" data-equation-target="43" tabindex="-1" role="group" aria-label="Формула (43)"><div class="equation-expression">$$f(t)=e^{\alpha t}(P(t)\cos\beta t+Q(t)\sin\beta t),$$</div><span class="equation-number" aria-hidden="true">(43)</span></div>
<p>где $P(t)$ и $Q(t)$ — вещественные многочлены степеней $m_1$ и $m_2$, то существует вещественное частное решение вида</p>
<div class="equation-target" data-equation-target="44" tabindex="-1" role="group" aria-label="Формула (44)"><div class="equation-expression">$$y=t^ke^{\alpha t}(R(t)\cos\beta t+S(t)\sin\beta t),$$</div><span class="equation-number" aria-hidden="true">(44)</span></div>
<p>где число $k$ есть кратность корня $\lambda=\alpha+\beta i$ уравнения (32), $k=0$, если $\alpha+\beta i$ не корень; $R(t)$ и $S(t)$ — многочлены степени $m=\max\{m_1,m_2\}$.</p>
<p><b>Доказательство.</b> Так как</p>
$$\cos\beta t=\frac{e^{i\beta t}+e^{-i\beta t}}2,\qquad \sin\beta t=\frac{e^{i\beta t}-e^{-i\beta t}}{2i},$$
<p>то в (43) $f=f_1+f_2$, где $f_1$ и $f_2$ — функции вида (40) с $\gamma=\alpha+\beta i$ и $\gamma=\alpha-\beta i$ соответственно. Решение уравнения $L(y)=f_1+f_2$ равно $y_1+y_2$, где $L(y_1)=f_1$, $L(y_2)=f_2$. Существуют частные решения $y_1$ и $y_2$ вида (41) с одним и тем же $k$ (корни $\alpha\pm\beta i$ имеют одну и ту же кратность). Переходя от $e^{(\alpha\pm\beta i)t}$ к $e^{\alpha t}\cos\beta t$ и $e^{\alpha t}\sin\beta t$, получаем (44).</p>
<p><b>Резонанс</b> (лекция 7): $\ddot x+\omega_0^2x=\frac{C_0}m\cos\omega t$. При $\omega=\omega_0$ число $i\omega_0$ — корень, $s=1$: $x_*=t(A\cos\omega_0t+B\sin\omega_0t)$, амплитуда растёт линейно.</p>
<p class="note">Из журнала: у $\sin$ и $\cos$ свои многочлены $R$ и $S$, а не общий.</p>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="C" data-src="lec" data-t="Оригинал и изображение" id="q13">
<header><span class="num">13</span><h4>Оригинал, показатель роста. Преобразование Лапласа. Смещение и запаздывание</h4><span class="tags">СДО №13 · лекции 7–8</span></header>
<details class="ans"><summary>Ответ</summary>
<p><b>Источники:</b> лекция 7; определение и основные свойства: <a href="https://mph1.phys.spbu.ru/~ivanov/3kypc/Files/s5_Lectures.pdf#page=99" class="filippov-ref" data-scan-pdf target="_blank" rel="noopener">А. А. Пожарский, § 13.1, с. 99–101</a> · <a class="filippov-ref" href="../archive/files/diffeq/Экзамен/Преобразование Лапласа.pdf#page=1" data-scan-pdf>Таблица курса (формулы)</a>.</p>
<p><b>Оригинал</b> $f(t)$: (1) $f(t)=0$ при $t&lt;0$; (2) кусочно непрерывна; (3) $|f(t)|\le Me^{s_0t}$. Наименьшее такое $s_0$ (точная нижняя грань) — <b>показатель роста</b>.</p>
<p><b>Изображение</b>: $F(p)=\int_0^\infty f(t)e^{-pt}\,dt$. При $\operatorname{Re}p&gt;s_0$ интеграл сходится абсолютно:
$$|F(p)|\le M\int_0^\infty e^{(s_0-\operatorname{Re}p)t}dt=\frac{M}{\operatorname{Re}p-s_0}.$$
Отсюда $F(p)\to0$ при $\operatorname{Re}p\to+\infty$. В полуплоскости $\operatorname{Re}p&gt;s_0$ функция $F$ аналитична.</p>
<p><b>Свойства</b> (все — заменой в интеграле):</p>
<ul>
<li>линейность: $\alpha f+\beta g\ \to\ \alpha F+\beta G$;</li>
<li>подобие: $f(at)\ \to\ \frac1aF(\frac pa)$, $a&gt;0$;</li>
<li><b>смещение</b>: $e^{at}f(t)\ \to\ F(p-a)$, так как $\int f\,e^{at}e^{-pt}dt=\int f\,e^{-(p-a)t}dt$;</li>
<li><b>запаздывание</b>: $\eta(t-a)f(t-a)\ \to\ e^{-ap}F(p)$, $a&gt;0$: замена $\tau=t-a$ даёт $\int_a^\infty f(t-a)e^{-pt}dt=e^{-ap}\int_0^\infty f(\tau)e^{-p\tau}d\tau$.</li>
</ul>
<p><b>Предельные теоремы:</b> $\lim_{p\to+\infty}pF(p)=f(0+)$ (начальное значение); если существует $\lim_{t\to\infty}f(t)$, то он равен $\lim_{p\to0+}pF(p)$ (конечное значение).</p>
<p class="note">В конспекте лекции 7 вторая теорема подписана как «о начальном значении» — это перепутано: при $p\to0$ получается значение на бесконечности.</p>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="C" data-src="lec" data-t="Свёртка, операторный метод" id="q14">
<header><span class="num">14</span><h4>Дифференцирование оригинала и изображения. Свёртка. Таблица. Операторный метод</h4><span class="tags">СДО №14 · лекция 8</span></header>
<details class="ans"><summary>Ответ</summary>
<p><b>Источники:</b> лекции 7–8; свойства и таблица изображений: <a href="https://mph1.phys.spbu.ru/~ivanov/3kypc/Files/s5_Lectures.pdf#page=100" class="filippov-ref" data-scan-pdf target="_blank" rel="noopener">А. А. Пожарский, § 13.1, с. 100–102</a> · <a class="filippov-ref" href="../archive/files/diffeq/Экзамен/Преобразование Лапласа.pdf#page=1" data-scan-pdf>Таблица курса (формулы)</a>.</p>
<p><b>Дифференцирование оригинала</b> (по частям): $\int_0^\infty f'e^{-pt}dt=[fe^{-pt}]_0^\infty+p\int_0^\infty fe^{-pt}dt=pF-f(0)$. Повторяя:
$$f^{(n)}\ \to\ p^nF-p^{n-1}f(0)-\dots-f^{(n-1)}(0).$$</p>
<p><b>Дифференцирование изображения</b>: $F'(p)=\int(-t)f(t)e^{-pt}dt$, т. е. $tf(t)\to-F'(p)$; отсюда $t^n\to\frac{n!}{p^{n+1}}$.</p>
<p><b>Свёртка</b>: $(f*g)(t)=\int_0^tf(\tau)g(t-\tau)\,d\tau$. <b>Теорема</b>: $f*g\to F(p)G(p)$. Доказательство — смена порядка интегрирования:
$$\int_0^\infty e^{-pt}\!\int_0^t f(\tau)g(t-\tau)d\tau\,dt=\int_0^\infty f(\tau)e^{-p\tau}\!\int_\tau^\infty g(t-\tau)e^{-p(t-\tau)}dt\,d\tau=FG.$$</p>
<div class="scroll"><table>
<tr><th>$f(t)$</th><th>$F(p)$</th><th>$f(t)$</th><th>$F(p)$</th></tr>
<tr><td>$1$</td><td>$\frac1p$</td><td>$e^{\lambda t}$</td><td>$\frac1{p-\lambda}$</td></tr>
<tr><td>$t^n$</td><td>$\frac{n!}{p^{n+1}}$</td><td>$t^ne^{\lambda t}$</td><td>$\frac{n!}{(p-\lambda)^{n+1}}$</td></tr>
<tr><td>$\sin\omega t$</td><td>$\frac{\omega}{p^2+\omega^2}$</td><td>$\cos\omega t$</td><td>$\frac{p}{p^2+\omega^2}$</td></tr>
<tr><td>$e^{\lambda t}\sin\omega t$</td><td>$\frac{\omega}{(p-\lambda)^2+\omega^2}$</td><td>$e^{\lambda t}\cos\omega t$</td><td>$\frac{p-\lambda}{(p-\lambda)^2+\omega^2}$</td></tr>
</table></div>
<p><b>Операторный метод.</b> Для $x''+a_1x'+a_0x=f$, $x(0)=x_0$, $x'(0)=x_1$: переходим к изображениям, получаем алгебраическое уравнение
$$X(p)=\frac{F(p)+px_0+x_1+a_1x_0}{p^2+a_1p+a_0},$$
раскладываем на простые дроби и по таблице возвращаемся к $x(t)$.</p>
<p><b>Формула Дюамеля</b> (задача 3 типового расчёта): пусть $z$ решает ту же задачу с правой частью $1$ и нулевыми условиями, $Z=\frac1{pP(p)}$. Тогда при нулевых условиях $Y=\frac{F}{P}=pZF$, и
$$y(t)=\int_0^t z'(t-\tau)f(\tau)\,d\tau\quad(\text{так как }z(0)=0).$$</p>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="D" data-src="out" data-star="1" data-t="Теорема Штурма" id="q15">
<header><span class="num">15</span><h4>Нули решений уравнения второго порядка. Теорема Штурма</h4><span class="tags">СДО №15 · <b>вне конспектов</b> · ★ доказательство короткое</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=111" data-scan-pdf data-scan-pdf-pages="111,112,113,114" title="Филиппов, 2-е изд., 2007 · § 12, леммы 7–8, кн. с. 110–111 (PDF с. 111–112) · § 12, теоремы 11–12, кн. с. 112–113 (PDF с. 113–114)">Филиппов: § 12, леммы 7–8 и теоремы 11–12</a></p>
<p>Пусть $y''+p(t)y'+q_0(t)y=0$, где $p,q_0$ непрерывны. При $p\in C^1$ замена $y=ue^{-\frac12\int p(t)\,dt}$ приводит его к виду $u''+q(t)u=0$ и сохраняет нули.</p>
<p>В обозначениях § 12 исходное уравнение имеет вид</p>
<div class="equation-target" data-equation-target="51" tabindex="-1" role="group" aria-label="Формула (51)"><div class="equation-expression">$$p_0(t)y''+p_1(t)y'+p_2(t)y=0.$$</div><span class="equation-number" aria-hidden="true">(51)</span></div>
<h5>Леммы 7–8</h5>
<p><b>Лемма 7.</b> Если $y(t)\not\equiv0$ — решение уравнения (51), $y(t_0)=0$, то $y'(t_0)\ne0$.</p>
<p><b>Доказательство.</b> Если бы $y(t_0)=y'(t_0)=0$, то при этих начальных условиях существовало бы два решения: данное решение $y(t)$ и нулевое решение $y_1(t)\equiv0$. Это противоречит теореме единственности.</p>
<p><b>Лемма 8.</b> Ненулевое решение $y(t)\not\equiv0$ уравнения (51) не может иметь бесконечно много нулей на конечном отрезке.</p>
<p><b>Доказательство.</b> Пусть на отрезке $[a,b]$ решение $y(t)\not\equiv0$ имеет бесконечное множество нулей. Выберем из них сходящуюся последовательность $t_1,t_2,\ldots\to t_0$. Тогда $t_0\in[a,b]$ и из $y(t_k)=0$ ($k=1,2,\ldots$) и непрерывности $y(t)$ следует $y(t_0)=0$. Решение $y(t)$ имеет производную $y'(t)$. Следовательно, существует</p>
$$\lim_{k\to\infty}\frac{y(t_k)-y(t_0)}{t_k-t_0}=y'(t_0).$$
<p>Числитель равен нулю, значит, $y'(t_0)=0$. Это противоречит лемме 7.</p>
<h5>Теорема 11 (о чередовании нулей)</h5>
<p>Нули двух любых линейно независимых решений уравнения (51) строго чередуются. То есть в промежутке между любыми двумя соседними нулями любого из этих решений содержится ровно один нуль другого решения.</p>
<p><b>Доказательство.</b> У этих решений нет общих нулей (в точке $t_1$, где $y_1(t_1)=y_2(t_1)=0$, вронскиан $W(t_1)=0$, а тогда решения были бы линейно зависимы по лемме 3). Предположим, что в промежутке $(t_1,t_2)$ между двумя соседними нулями одного из решений, например $y_2$, нет нулей решения $y_1$. Тогда на отрезке $[t_1,t_2]$ имеем $y_1(t)\ne0$, $W(t)\ne0$, производная</p>
$$\frac{d}{dt}\left(\frac{y_2}{y_1}\right)=\frac{y_1y'_2-y'_1y_2}{y_1^2}=\frac{W}{y_1^2}$$
<p>сохраняет знак и функция $y_2(t)/y_1(t)$ строго монотонна. Но это невозможно, так как $y_2(t_1)=y_2(t_2)=0$.</p>
<p>Значит, в промежутке $(t_1,t_2)$ есть нули решения $y_1$. Их — конечное число по лемме 8. Если их более одного, то в промежутках между ними не было бы ни одного нуля решения $y_2$, а это невозможно по доказанному. Следовательно, в $(t_1,t_2)$ есть ровно один нуль решения $y_1$.</p>
<h5>Теорема 12 (теорема сравнения)</h5>
<p>Рассмотрим два уравнения</p>
<div class="equation-target" data-equation-target="а" tabindex="-1" role="group" aria-label="Формула (а)"><div class="equation-expression">$$y''+q(t)y=0,$$</div><span class="equation-number" aria-hidden="true">(а)</span></div>
<div class="equation-target" data-equation-target="б" tabindex="-1" role="group" aria-label="Формула (б)"><div class="equation-expression">$$z''+Q(t)z=0,$$</div><span class="equation-number" aria-hidden="true">(б)</span></div>
<p>где $Q(t)\ge q(t)$, функции $q$ и $Q$ непрерывны. Тогда в промежутке между двумя соседними нулями $t=a$ и $t=b$ любого решения $y\not\equiv0$ уравнения (а) имеется по меньшей мере один нуль любого решения $z\not\equiv0$ уравнения (б), или же $z(a)=z(b)=0$, $Q(t)=q(t)$ на $[a,b]$.</p>
<p><b>Доказательство.</b> Предположим, что для решений $y$ и $z$ имеем $y(a)=y(b)=0$, $y(t)\ne0$, $z(t)\ne0$ ($a&lt;t&lt;b$).</p>
<p>Будем считать, что на $(a,b)$ имеем $y(t)&gt;0$, $z(t)&gt;0$ (если не так, то вместо $y$ и $z$ можно рассмотреть решения $y_1=-y$, $z_1=-z$).</p>
<p>Умножая уравнение (а) на $z$, (б) — на $y$ и вычитая, имеем</p>
<div class="equation-target" data-equation-target="53" tabindex="-1" role="group" aria-label="Формула (53)"><div class="equation-expression">$$y''z-z''y+(q-Q)yz=0.$$</div><span class="equation-number" aria-hidden="true">(53)</span></div>
<p>Так как $y''z-z''y=(y'z-yz')'$, то интегрируя (53) от $t=a$ до $t=b$, получаем</p>
<div class="equation-target" data-equation-target="54" tabindex="-1" role="group" aria-label="Формула (54)"><div class="equation-expression">$$(y'z-yz')_{t=b}-(y'z-yz')_{t=a}=\int_a^b (Q(t)-q(t))yz\,dt.$$</div><span class="equation-number" aria-hidden="true">(54)</span></div>
<p>Имеем $y(a)=y(b)=0$, поэтому левая часть равна $y'z|_{t=b}-y'z|_{t=a}$. Учитывая лемму 7 и неравенство $y(t)&gt;0$ на $(a,b)$, имеем $y'(a)&gt;0$, $y'(b)&lt;0$. Так как $z(t)&gt;0$ на $(a,b)$, то в силу непрерывности функции $z$ имеем $z(a)\ge0$, $z(b)\ge0$. Значит, левая часть в (54) неположительна.</p>
<p>В правой части $Q\ge q$, $yz&gt;0$ на $(a,b)$, поэтому она неотрицательна.</p>
<p>Если хотя бы одно из равенств $z(a)=0$, $z(b)=0$, $Q(t)\equiv q(t)$ на $(a,b)$ не выполняется, получаем противоречие. Теорема доказана.</p>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="D" data-src="out" data-t="Кнезер, краевые задачи" id="q16">
<header><span class="num">16</span><h4>Следствия из теоремы Штурма. Теорема Кнезера. Краевые задачи, теорема об альтернативе</h4><span class="tags">СДО №16 · <b>вне конспектов</b></span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=112" data-scan-pdf data-scan-pdf-pages="112,113,114,115,117,118" title="Филиппов, 2-е изд., 2007 · § 12, теорема 10, кн. с. 111 (PDF с. 112) · теорема 12 и пример 16, кн. с. 112–114 (PDF с. 113–115) · признаки колеблемости, п. 3, кн. с. 114 (PDF с. 115) · § 13, теорема 13, кн. с. 116–117 (PDF с. 117–118)">Филиппов: § 12, теоремы 10, 12, пример 16 и п. 3; § 13, теорема 13</a></p>
<p><b>Теорема 10 и следствие сравнения.</b> (1) При $q(t)\le0$ ненулевое решение $y''+q(t)y=0$ имеет не более одного нуля. Если бы имелись соседние нули $a,b$, можно было бы считать $y&gt;0$ внутри. Тогда $y'(a)&gt;0$ и $y''=-qy\ge0$, откуда $y$ возрастает на $[a,b]$, что невозможно. (2) Если $0&lt;m\le M$ и $m^2\le q(x)\le M^2$, расстояние $d$ между соседними нулями: $\frac\pi M\le d\le\frac\pi m$ — сравнение с $z''+m^2z=0$ и $z''+M^2z=0$, у которых нули через $\pi/m$ и $\pi/M$.</p>
<p><b>Признаки Кнезера (§ 12, п. 3).</b> Для $y''+q(x)y=0$ на $[x_0,\infty)$: если $x^2q(x)\le\frac14$ при больших $x$, ненулевые решения имеют конечное число нулей (не колеблются); если $x^2q(x)\ge\frac14+\varepsilon$, каждое ненулевое решение имеет бесконечно много нулей. <i>Идея:</i> сравнение с уравнением Эйлера $y''+\frac c{x^2}y=0$: оно решается через $y=x^k$, $k(k-1)+c=0$, и корни комплексные (решения $\sqrt x\cos(\beta\ln x)$ колеблются) ровно при $c&gt;\frac14$.</p>
<p><b>Краевая задача</b>: $y''+p y'+qy=f$ на $[a,b]$, условия на обоих концах: $\alpha_1y(a)+\beta_1y'(a)=A$, $\alpha_2y(b)+\beta_2y'(b)=B$. <b>Корректная</b> — имеет единственное решение при любых $f,A,B$.</p>
<h5>Теорема 13 (об альтернативе)</h5>
<p>Рассмотрим уравнение</p>
<div class="equation-target" data-equation-target="58" tabindex="-1" role="group" aria-label="Формула (58)"><div class="equation-expression">$$a_0(t)y^{(n)}+a_1(t)y^{(n-1)}+\ldots+a_n(t)y=f(t)\quad(n\ge2)$$</div><span class="equation-number" aria-hidden="true">(58)</span></div>
<p>(все $a_i(t)$ и $f(t)$ непрерывны, $a_0(t)\ne0$) с $n$ линейными краевыми условиями. Возможны только два случая: или 1) задача имеет единственное решение при любых правых частях в уравнении и краевых условиях, или 2) однородная задача (левые части те же, а правые заменяются нулями) имеет бесконечно много решений, а неоднородная задача при некоторых правых частях имеет бесконечно много решений, а при всех других — не имеет решений.</p>
<p><b>Доказательство.</b> Общее решение уравнения (58) имеет вид</p>
<div class="equation-target" data-equation-target="59" tabindex="-1" role="group" aria-label="Формула (59)"><div class="equation-expression">$$y=c_1y_1+\ldots+c_ny_n+v,$$</div><span class="equation-number" aria-hidden="true">(59)</span></div>
<p>где $y_1,\ldots,y_n$ — линейно независимые решения однородного уравнения, $v$ — частное решение уравнения (58), $c_1,\ldots,c_n$ — произвольные постоянные. Подставляя (59) в краевые условия и перенося $v$ в правую часть, получаем систему $n$ линейных алгебраических уравнений относительно $c_1,\ldots,c_n$. Коэффициенты системы зависят только от значений $y_i,y'_i,\ldots$ в заданных точках $t$ и не зависят от правых частей уравнения и краевых условий. Если данная задача однородна, то правые части алгебраических уравнений равны нулю.</p>
<p>Возможны только два следующих случая.</p>
<ol>
<li>Если детерминант системы не равен нулю, то система имеет единственное решение $c_1,\ldots,c_n$ при любых правых частях. Подставляя эти $c_1,\ldots,c_n$ в (59), получаем единственное решение краевой задачи.</li>
<li>Если детерминант системы равен нулю, то однородная система (т. е. при правых частях, равных нулю) имеет бесконечно много решений относительно $c_1,\ldots,c_n$, а неоднородная система имеет решение не при любых правых частях. Если она имеет решение, то она имеет бесконечно много решений, так как к этому решению можно прибавить любое решение однородной системы, умноженное на любую постоянную. Для любого набора постоянных $c_1,\ldots,c_n$, удовлетворяющего системе, формула (59) дает решение краевой задачи. Для разных наборов $c_1,\ldots,c_n$ эти решения различны, так как функции $y_1,\ldots,y_n$ линейно независимы.</li>
</ol>
<p>Из 1) и 2) следует утверждение теоремы.</p>
<p class="note">Пример: $y''+y=0$, $y(0)=y(\pi)=0$ имеет решение $\sin x$. Для $y''+y=1$ с теми же условиями: $y=C_1\cos x+C_2\sin x+1$, $y(0)=0\Rightarrow C_1=-1$, $y(\pi)=2\ne0$ — решений нет.</p>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="E" data-src="lec" data-t="Линейные системы" id="q17">
<header><span class="num">17</span><h4>Линейные системы: ФСР, определитель Вронского, вариация постоянных</h4><span class="tags">лекция 9</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=73" data-scan-pdf data-scan-pdf-pages="73,74,75,76,77,78,79,80" title="Филиппов, 2-е изд., 2007 · § 9, леммы 2–3, теоремы 2, 5 и п. 5, кн. с. 72–79 (PDF с. 73–80)">Филиппов: § 9, леммы 2–3, теоремы 2, 5 и п. 5</a></p>
<p>Система $\mathbf y'=A(x)\mathbf y+\mathbf v(x)$ (на лекции знак при $A$ другой: $\mathbf y'+A\mathbf y=\mathbf v$ — суть та же). Линейная комбинация решений однородной системы — решение.</p>
<div data-book-card="К15"></div>
<p><b>Вариация</b>: $\mathbf y_{\text{ч}}=\sum C_i(x)\mathbf y^{(i)}$. После подстановки слагаемые с $C_i$ сокращаются, остаётся $\sum C_i'\mathbf y^{(i)}=\mathbf v$ — линейная система с определителем $W\ne0$. В матричной записи $\Phi\,\mathbf C'=\mathbf v$, где $\Phi$ — фундаментальная матрица.</p>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="E" data-src="lec" data-t="Системы с постоянными коэффициентами" id="q18">
<header><span class="num">18</span><h4>Системы с постоянными коэффициентами: собственные значения, комплексные и кратные корни</h4><span class="tags">лекция 10 · это же метод задачи 2 билета</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=126" data-scan-pdf data-scan-pdf-pages="126,127,128,129,130,131" title="Филиппов, 2-е изд., 2007 · § 14, п. 1–2, лемма 9 и теорема 16, кн. с. 125–130 (PDF с. 126–131)">Филиппов: § 14, п. 1–2, лемма 9 и теорема 16</a></p>
<p>Ищем $\mathbf y=e^{\lambda x}\mathbf v$: подстановка в $\mathbf y'=A\mathbf y$ даёт $(A-\lambda I)\mathbf v=0$, ненулевой $\mathbf v$ есть при $\det(A-\lambda I)=0$.</p>
<p><b>Различные вещественные</b>: $\mathbf y=\sum C_ie^{\lambda_ix}\mathbf v_i$.</p>
<p><b>Комплексные</b> $\lambda=\alpha+i\beta$, $\mathbf v=\mathbf a+i\mathbf b$: вещественная и мнимая части $e^{\lambda x}\mathbf v$:
$$e^{\alpha x}(\mathbf a\cos\beta x-\mathbf b\sin\beta x),\quad e^{\alpha x}(\mathbf a\sin\beta x+\mathbf b\cos\beta x).$$
Сопряжённый корень новых решений не даёт.</p>
<p><b>Кратный корень, жорданова клетка размера 2</b> $\lambda$ с одним собственным вектором $\mathbf v_0$: присоединённый $\mathbf v_1$ из $(A-\lambda I)\mathbf v_1=\mathbf v_0$; решения $e^{\lambda x}\mathbf v_0$ и $e^{\lambda x}(x\mathbf v_0+\mathbf v_1)$. Либо подставить $\mathbf y=e^{\lambda x}(\boldsymbol\alpha_0+\boldsymbol\alpha_1x)$ и сравнить коэффициенты.</p>
<p><b>Исключение</b> (часто быстрее на экзамене): пример лекции $y'=y+2z$, $z'=4y+3z$. Из первого $z=\frac{y'-y}2$, подставляем во второе: $y''-4y'-5y=0$, $\lambda=5,-1$; затем $z$ — из выражения через $y$, без новых постоянных.</p>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="E" data-src="lec" data-star="1" data-t="Матричная экспонента" id="q19">
<header><span class="num">19</span><h4>Матричная экспонента. Задача Коши $\dot x=Ax$</h4><span class="tags">лекция 11 · <b>★ доказательство целиком</b></span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=139" data-scan-pdf data-scan-pdf-pages="139,140,141,142,143" title="Филиппов, 2-е изд., 2007 · § 15, леммы 10–11, свойства 1–2 и следствия, кн. с. 138–141 (PDF с. 139–142) · преобразование подобия, п. 3, кн. с. 142 (PDF с. 143)">Филиппов: § 15, леммы 10–11, свойства 1–2, следствия и п. 3</a></p>
<div data-book-card="К18"></div>
<div data-book-card="К17"></div>
<p><b>Следствие 3.</b> $\det e^{tA}=e^{ts}$, $s=a_{11}+a_{22}+\ldots+a_{nn}$ — след матрицы $A$.</p>
<p>Это следует из формулы Лиувилля (11), так как столбцы детерминанта — решения и $\det e^{tA}$ есть вронскиан $W(t)$, а $W(0)=\det E=1$.</p>
<p><b>Через Лаплас</b>: $pY-x_0=AY$, $Y=(pI-A)^{-1}x_0$, значит $e^{At}\leftrightarrow(pI-A)^{-1}$.</p>
<p class="note">Общие знания, на лекции не было: для $\dot x=Ax+f(t)$ решение $x=e^{At}x_0+\int_0^te^{A(t-s)}f(s)\,ds$ — это вариация постоянных в матричной форме.</p>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="E" data-src="lec" data-t="Фазовые портреты, устойчивость" id="q20">
<header><span class="num">20</span><h4>Особые точки на плоскости. Устойчивость по Ляпунову</h4><span class="tags">лекции 12–13</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=160" data-scan-pdf data-scan-pdf-pages="160,161,162,163,164,165,166,167,177,178,179,180,182,183,184,185,186,187,188" title="Филиппов, 2-е изд., 2007 · § 18, определения и теорема 2, кн. с. 159–166 (PDF с. 160–167) · § 20, теорема 7, кн. с. 176–179 (PDF с. 177–180) · § 21, п. 1, особые точки на плоскости, кн. с. 181–187 (PDF с. 182–188)">Филиппов: § 18, определения и теорема 2; § 20, теорема 7; § 21, п. 1</a></p>
<p>$\dot x=ax+by$, $\dot y=cx+dy$, $\det A\ne0$ ⇒ единственная особая точка $(0,0)$.</p>
<div class="scroll"><table>
<tr><th>Собственные значения</th><th>Точка</th><th>Устойчивость</th></tr>
<tr><td>вещественные, одного знака</td><td>узел</td><td>оба $&lt;0$ — асимпт. устойчив; $&gt;0$ — неустойчив</td></tr>
<tr><td>вещественные, разных знаков</td><td>седло</td><td>неустойчиво</td></tr>
<tr><td>$\alpha\pm i\beta$, $\alpha\ne0$</td><td>фокус</td><td>$\alpha&lt;0$ — асимпт. устойчив; $\alpha&gt;0$ — неустойчив</td></tr>
<tr><td>$\pm i\beta$</td><td>центр</td><td>устойчив, но не асимптотически</td></tr>
<tr><td>$\lambda_1=\lambda_2$, два собственных вектора</td><td>дикритический узел</td><td>по знаку $\lambda$</td></tr>
<tr><td>$\lambda_1=\lambda_2$, один вектор</td><td>вырожденный узел</td><td>по знаку $\lambda$</td></tr>
</table></div>
<p><b>Устойчивость по Ляпунову</b>: $\forall\varepsilon&gt;0\ \exists\delta&gt;0$: $\|x(t_0)-\bar x(t_0)\|&lt;\delta\Rightarrow\|x(t)-\bar x(t)\|&lt;\varepsilon$ при всех $t\ge t_0$. <b>Асимптотическая</b>: устойчиво и, кроме того, $\|x(t)-\bar x(t)\|\to0$ при $t\to\infty$ для всех достаточно близких начальных данных.</p>
<div data-book-card="К19"></div>
<div data-book-card="К20"></div>
<p><b>Задача 2 билета (система 3×3).</b> Найти $\lambda_{1,2,3}$, общее решение, затем вывод об устойчивости нулевого решения по знакам $\operatorname{Re}\lambda$ (К19). Если система нелинейная — особые точки, линеаризация (якобиан), теорема Ляпунова по первому приближению (К20). Пример с практики 08.12, №803: $\det(A-\lambda E)=-(\lambda-1)(\lambda^2+1)$, корень $\lambda=1&gt;0$ — нулевое решение неустойчиво.</p>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article><article class="q" data-b="E" data-src="mix" data-t="Уравнение Эйлера" id="q21">
<header><span class="num">21</span><h4>Однородное уравнение Эйлера (общий случай)</h4><span class="tags">алгоритм; понижение порядка — лекция 4, Лиувилль — лекция 6</span></header>
<details class="ans"><summary>Ответ</summary>
<p class="source"><b>Источник:</b> <a class="filippov-ref" href="../filippov-2007.pdf#page=88" data-scan-pdf data-scan-pdf-pages="88,89,109,110" title="Филиппов, 2-е изд., 2007 · § 11, п. 5, уравнение Эйлера, кн. с. 108–109 (PDF с. 109–110) · § 10, п. 3, понижение порядка, кн. с. 87–88 (PDF с. 88–89)">Филиппов: § 10, п. 3; § 11, п. 5 (Эйлер)</a></p>
<p>$x^2y''+axy'+by=0$, $x&gt;0$ (на $x&lt;0$ можно использовать $t=\ln|x|$).</p>
<p><b>Способ 1 (метод Эйлера).</b> Замена $x=e^t$: $xy'=\dot y$, $x^2y''=\ddot y-\dot y$, получаем уравнение с постоянными коэффициентами $\ddot y+(a-1)\dot y+by=0$. Характеристическое уравнение: $k^2+(a-1)k+b=0$. Эквивалентно сразу подставить $y=x^k$.</p>
<div class="scroll"><table>
<tr><th>Корни</th><th>Решения по $x$</th></tr>
<tr><td>$k_1\ne k_2$ вещественные</td><td>$x^{k_1},\ x^{k_2}$</td></tr>
<tr><td>$k$ кратный</td><td>$x^k,\ x^k\ln x$</td></tr>
<tr><td>$\alpha\pm i\beta$</td><td>$x^\alpha\cos(\beta\ln x),\ x^\alpha\sin(\beta\ln x)$</td></tr>
</table></div>
<p><b>Способ 2 (понижение порядка в общем случае).</b> Если известно ненулевое решение $y_1=x^{k_1}$, делим уравнение на $x^2$. По формуле Абеля — Лиувилля $W=x^{-a}$ (с точностью до постоянного ненулевого множителя), поэтому
$$y_2=y_1\int\frac{W}{y_1^2}\,dx=x^{k_1}\int x^{-a-2k_1}dx.$$
Эквивалентно: $y=y_1u$, $u'=z$ — уравнение первого порядка для $z$. Например, $x^2y''-xy'+y=0$, $y_1=x$, $W=x$, $y_2=x\ln x$.</p>
</details>
<div class="rate"><button type="button" data-s="know">Самостоятельно</button><button type="button" data-s="rep">Повторить</button><a class="tomap" href="#groups">к карте</a></div>
</article>`;
// End DU theory HTML.

const R=String.raw;
const P=[
{id:'A1',tr:'A',rung:1,short:R`$x^2y''-2xy'-4y=0$`,
 cond:R`Найти общее решение уравнения методом Эйлера. $$x^2y''-2xy'-4y=0,\qquad x\ne0.$$`,
 steps:[
 ["Узнать тип",R`При $y''$, $y'$, $y$ стоят $x^2$, $x$, $1$ — однородное уравнение Эйлера. Замена $t=\ln|x|$, $x=\pm e^t$.`,''],
 ["Производные в новой переменной",R`$$xy'=\dot y,\qquad x^2y''=\ddot y-\dot y.$$`,R`Откуда: $y'=\frac{dy}{dt}\frac{dt}{dx}=\frac{\dot y}{x}$; $y''=\frac{d}{dx}\Bigl(\frac{\dot y}{x}\Bigr)=\frac{\ddot y-\dot y}{x^2}$ (производная $\dot y$ по $x$ равна $\ddot y/x$). Этот вывод могут спросить.`],
 [R`Уравнение по $t$`,R`$$\begin{aligned}\ddot y-\dot y-2\dot y-4y&=0,\\\ddot y-3\dot y-4y&=0.\end{aligned}$$`,R`Частая ошибка — забыть $-\dot y$ из $x^2y''$.`],
 ["Характеристическое уравнение",R`Для уравнения $\ddot y-3\dot y-4y=0$ подставим $y=e^{\lambda t}$: $$\lambda^2-3\lambda-4=(\lambda-4)(\lambda+1)=0.$$ Корни $\lambda_1=4$, $\lambda_2=-1$, поэтому $y=C_1e^{4t}+C_2e^{-t}$.`,''],
 ["Ответ",R`$e^{t}=|x|$: $$y=C_1x^4+\frac{C_2}{|x|}.$$ Константы на положительной и отрицательной полуосях выбираются независимо.`,R`Короче: сразу $y=|x|^k$ даёт то же уравнение $k(k-1)-2k-4=0$, потому что $e^{kt}=|x|^k$. На экзамене начинай с замены — Беднов называет методом Эйлера именно её.`]]},
{id:'A2',tr:'A',rung:2,short:R`$x^2y''-3xy'+4y=0$`,
 cond:R`Найти общее решение уравнения методом Эйлера. $$x^2y''-3xy'+4y=0,\qquad x\ne0.$$`,hide:2,
 steps:[
 [R`Замена $t=\ln|x|$`,R`Положим $t=\ln|x|$, тогда $xy'=\dot y$, $x^2y''=\ddot y-\dot y$. $\ddot y-\dot y-3\dot y+4y=0\;\Rightarrow\;\ddot y-4\dot y+4y=0$.`,''],
 ["Корни",R`$\lambda^2-4\lambda+4=(\lambda-2)^2=0$. Корень $\lambda=2$ кратности 2: два решения $e^{2t}$ и $te^{2t}$. Значит, $y=(C_1+C_2t)e^{2t}$.`,''],
 ["Ответ",R`$t=\ln|x|$, $e^{2t}=x^2$: $$y=x^2(C_1+C_2\ln|x|).$$ Константы на положительной и отрицательной полуосях выбираются независимо.`,R`Вот откуда $\ln|x|$ при кратном корне: это $t$ из $te^{\lambda t}$.`]]},
{id:'A3',tr:'A',rung:3,short:R`$x^2y''+xy'+9y=0$`,
 cond:R`Найти общее решение уравнения методом Эйлера. $$x^2y''+xy'+9y=0,\qquad x\ne0.$$`,hide:2,
 steps:[
 [R`Замена $t=\ln|x|$`,R`Положим $t=\ln|x|$, тогда $xy'=\dot y$, $x^2y''=\ddot y-\dot y$. $\ddot y-\dot y+\dot y+9y=0\;\Rightarrow\;\ddot y+9y=0$.`,''],
 ["Корни",R`Характеристическое уравнение: $\lambda^2+9=0$, откуда $\lambda=\pm3i$. Для пары $\alpha\pm i\beta$ общее вещественное решение имеет вид $e^{\alpha t}(C_1\cos\beta t+C_2\sin\beta t)$. Здесь $\alpha=0$, $\beta=3$, поэтому $y=C_1\cos3t+C_2\sin3t$.`,''],
 ["Ответ",R`$$\begin{aligned}y&=C_1\cos(3\ln|x|)\\&\quad+C_2\sin(3\ln|x|).\end{aligned}$$ Константы на положительной и отрицательной полуосях выбираются независимо.`,'']]},
{id:'A4',tr:'A',rung:4,short:R`$x^2y''-xy'+5y=0$`,
 cond:R`Найти общее решение уравнения методом Эйлера. $$x^2y''-xy'+5y=0,\qquad x\ne0.$$`,hide:99,
 steps:[
 [R`Замена $t=\ln|x|$`,R`Положим $t=\ln|x|$, тогда $xy'=\dot y$, $x^2y''=\ddot y-\dot y$. $$\begin{aligned}\ddot y-\dot y-\dot y+5y&=0,\\\ddot y-2\dot y+5y&=0.\end{aligned}$$`,''],
 ["Корни",R`$\lambda^2-2\lambda+5=(\lambda-1)^2+4=0$, поэтому $\lambda=1\pm2i$ и $y=e^t(C_1\cos2t+C_2\sin2t)$.`,''],
 ["Ответ",R`$$\begin{aligned}y&=C_1|x|\cos(2\ln|x|)\\&\quad+C_2|x|\sin(2\ln|x|).\end{aligned}$$ Константы на положительной и отрицательной полуосях выбираются независимо.`,'']]},
{id:'A5',tr:'A',rung:4,short:R`$x^3y'''+xy'-y=0$`,
 cond:R`Найти общее решение уравнения методом Эйлера. $$x^3y'''+xy'-y=0,\qquad x\ne0.$$`,hide:99,
 steps:[
 ["Третья производная",R`При замене $t=\ln|x|$ имеем $xy'=\dot y$. Третья производная: $x^3y'''=\dddot y-3\ddot y+2\dot y$ (оператор $D(D-1)(D-2)$, где $D=\frac d{dt}$).`,R`Общее правило: $x^ny^{(n)}=D(D-1)\cdots(D-n+1)\,y$.`],
 [R`Уравнение по $t$`,R`$$\dddot y-3\ddot y+2\dot y+\dot y-y=0$$ $$\dddot y-3\ddot y+3\dot y-y=0.$$ Характеристическое уравнение: $\lambda^3-3\lambda^2+3\lambda-1=(\lambda-1)^3=0$.`,''],
 ["Корни",R`$\lambda=1$ кратности 3: $y=e^t(C_1+C_2t+C_3t^2)$.`,''],
 ["Ответ",R`$$\begin{aligned}y&=C_1|x|+C_2|x|\ln|x|\\&\quad+C_3|x|\ln^2|x|.\end{aligned}$$ Константы на положительной и отрицательной полуосях выбираются независимо.`,'']]},
{"id":"B1","tr":"B","rung":1,"short":"$x^2y''-2xy'=0$","cond":"$$x^2y''-2xy'=0,\\qquad x\\ne0.$$ Найти общее решение понижением порядка.",
 "steps":[
  ["Замена","Нет $y$ без производной. Положим $p(x)=y'$, тогда $p'=y''$: $$x^2p'-2xp=0.$$","Порядок уменьшился с двух до одного."],
  ["Разделить переменные","$p'=\\frac{2p}{x}$. При $p\\ne0$: $$\\frac{dp}{p}=2\\frac{dx}{x}.$$","$p=0$ тоже решение и даёт постоянное $y$."],
  ["Найти $p$","$\\ln|p|=2\\ln|x|+C$, поэтому $$p=C_1x^2.$$","$C_1=0$ включает потерянное при делении решение."],
  ["Вернуться к $y$","$y'=C_1x^2$. Интегрируем: $$y=\\frac{C_1x^3}{3}+C_2.$$",""],
  ["Ответ","$$y=C_1x^3+C_2.$$ Константы на положительной и отрицательной полуосях выбираются независимо.","Множитель 1/3 включён в произвольную постоянную."]
 ]},
{"id":"B2","tr":"B","rung":2,"short":"$x^2y''+3xy'=0$","cond":"$$x^2y''+3xy'=0,\\qquad x\\ne0.$$ Найти общее решение понижением порядка.","hide":2,
 "steps":[
  ["Замена","$p=y'$, $p'=y''$: $x^2p'+3xp=0$.",""],
  ["Решить уравнение для $p$","$\\frac{dp}{p}=-3\\frac{dx}{x}$, $\\ln|p|=-3\\ln|x|+C$, $p=C_1x^{-3}$ (знак $x$ поглощён постоянной на каждом интервале).","$p=0$ включено при $C_1=0$."],
  ["Интегрировать","$y=\\int C_1x^{-3}dx=-\\frac{C_1}{2x^2}+C_2$.",""],
  ["Ответ","$$y=\\frac{C_1}{x^2}+C_2.$$ Константы на положительной и отрицательной полуосях выбираются независимо.",""]
 ]},
{"id":"B3","tr":"B","rung":3,"short":"$x^2y''+xy'=0$","cond":"$$x^2y''+xy'=0,\\qquad x\\ne0.$$ Найти общее решение понижением порядка.","hide":3,
 "steps":[
  ["Замена","$p=y'$, $p'=y''$: $x^2p'+xp=0$.",""],
  ["Решить уравнение для $p$","При $p\\ne0$: $\\frac{dp}{p}=-\\frac{dx}{x}$, $\\ln|p|=-\\ln|x|+C$, откуда $p=\\frac{C_1}{x}$.","$p=0$ тоже решение и включено при $C_1=0$."],
  ["Интегрировать","$y=\\int\\frac{C_1}{x}\\,dx=C_1\\ln|x|+C_2$.",""],
  ["Ответ","$$y=C_1\\ln|x|+C_2.$$ Константы на положительной и отрицательной полуосях выбираются независимо.","Логарифм появляется при интегрировании $1/x$."]
 ]},
{"id":"B4","tr":"B","rung":4,"short":"$2x^2y''+5xy'=0$","cond":"$$2x^2y''+5xy'=0,\\qquad x\\ne0.$$ Найти общее решение понижением порядка.","hide":99,
 "steps":[
  ["Замена","$p=y'$, $p'=y''$: $2x^2p'+5xp=0$.",""],
  ["Решить уравнение для $p$","$\\frac{dp}{p}=-\\frac52\\frac{dx}{x}$, $\\ln|p|=-\\frac52\\ln|x|+C$, $p=C_1|x|^{-5/2}$; $p=0$ включено.",""],
  ["Интегрировать","$y=\\int C_1|x|^{-5/2}\\,dx=-\\frac23 C_1\\operatorname{sgn}(x)|x|^{-3/2}+C_2$ на каждом из интервалов $x&gt;0$ и $x&lt;0$.",""],
  ["Ответ","$$y=\\frac{C_1}{|x|^{3/2}}+C_2.$$ Константы на положительной и отрицательной полуосях выбираются независимо.","Знак и множитель включены в произвольную постоянную на каждом интервале."]
 ]}
];
const pm=(...rows)=>R`\begin{pmatrix}`+rows.join(R`\\`)+R`\end{pmatrix}`;
const S=[
{id:'C1',tr:'C',rung:1,short:R`№803: $\lambda=1,\ \pm i$`,
 cond:R`$$\dot X=AX$$ $$A=${pm('2&-1&2','1&0&2','-2&1&-1')}.$$ Найти общее решение и исследовать устойчивость нулевого решения. (Практика 08.12.)`,
 steps:[
 ["Характеристическое уравнение",R`Ищем корни характеристического уравнения $\det(A-\lambda E)=0$. Обозначим $\Delta=\det(A-\lambda E)$ и раскроем по первой строке: $$\begin{aligned}\Delta&=(2-\lambda)(\lambda^2+\lambda-2)\\&\quad+3-\lambda+2(1-2\lambda)\\&=-\lambda^3+\lambda^2-\lambda+1\\&=(1-\lambda)(\lambda^2+1).\end{aligned}$$`,"Ищи целый корень среди делителей свободного члена или группируй."],
 ["Корни",R`$\lambda_1=1$, $\lambda_{2,3}=\pm i$.`,''],
 [R`Вектор для $\lambda=1$`,R`Записываем систему $(A-E)\mathbf v=0$: $$A-E=\begin{pmatrix}1&-1&2\\1&-1&2\\-2&1&-2\end{pmatrix}.$$ Первые две строки одинаковы; оставим одну из них. $$\begin{cases}x-y+2z=0, & (1)\\-2x+y-2z=0. & (2)\end{cases}$$ $(1)+(2)$, чтобы исключить $y$ и $z$: $$\begin{aligned}-x&=0,\\x&=0.\end{aligned}$$ Подставляем $x=0$ в $(1)$: $$\begin{aligned}-y+2z&=0,\\y&=2z.\end{aligned}$$ Выбираем свободный параметр $z=1$, чтобы получить ненулевой вектор: $$\mathbf v_1=(0,2,1)^T.$$`,"Здесь можно отбросить именно одну из двух одинаковых строк. Нулевой определитель сам по себе не означает, что можно отбросить любую строку."],
 [R`Вектор для $\lambda=i$`,R`Решаем $(A-iE)\mathbf v=0$. Используем вторую и третью независимые строки: $$\begin{cases}x-iy+2z=0, & (1)\\-2x+y-(1+i)z=0. & (2)\end{cases}$$ Выбираем $z=-1$ (свободный параметр). Тогда $$\begin{cases}x-iy=2, & (1)\\-2x+y=-1-i. & (2)\end{cases}$$ Из $(1)$ выражаем $x$: $$x=2+iy.$$ Подставляем в $(2)$: $$\begin{aligned}-2(2+iy)+y&=-1-i,\\-4+(1-2i)y&=-1-i,\\(1-2i)y&=3-i.\end{aligned}$$ Делим на $1-2i$, умножая числитель и знаменатель на сопряжённое: $$\begin{aligned}y&=\frac{3-i}{1-2i}\\&=\frac{(3-i)(1+2i)}{5}\\&=1+i.\end{aligned}$$ Возвращаемся к $x$: $$\begin{aligned}x&=2+i(1+i)\\&=1+i.\end{aligned}$$ Получаем $$\mathbf v=(1+i,\ 1+i,\ -1)^T.$$ Проверка в исходной системе из трёх строк: $$\begin{aligned}(2-i)(1+i)-(1+i)-2&=0,\\(1+i)-i(1+i)-2&=0,\\-2(1+i)+(1+i)+(1+i)&=0.\end{aligned}$$ Значит $(A-iE)\mathbf v=0$.`,R`Для $-i$ вектор сопряжённый — считать не нужно (К16).`],
 ["Два вещественных решения",R`Если $\lambda=\alpha+i\beta$ и $\mathbf v=\mathbf a+i\mathbf b$, то из вещественной и мнимой частей $e^{\lambda t}\mathbf v$ получаем два вещественных решения: $$e^{\alpha t}(\mathbf a\cos\beta t-\mathbf b\sin\beta t),$$ $$e^{\alpha t}(\mathbf a\sin\beta t+\mathbf b\cos\beta t).$$ Здесь $\alpha=0$, $\beta=1$, $\mathbf a=(1,1,-1)^T$, $\mathbf b=(1,1,0)^T$. Для $\lambda=1$ получаем $e^t\mathbf v_1$. Складываем все три решения с произвольными постоянными.`,''],
 ["Ответ",R`$$\begin{aligned}X&=C_1e^{t}\begin{pmatrix}0\\2\\1\end{pmatrix}\\&+C_2\begin{pmatrix}\cos t-\sin t\\\cos t-\sin t\\-\cos t\end{pmatrix}\\&+C_3\begin{pmatrix}\cos t+\sin t\\\cos t+\sin t\\-\sin t\end{pmatrix}.\end{aligned}$$ $\lambda_1=1&gt;0$ ⇒ нулевое решение <b>неустойчиво</b> (К19). Решение $\varepsilon e^{t}(0,2,1)^T$ стартует сколь угодно близко к нулю и уходит на бесконечность.`,R`Для линейной системы это теорема Ляпунова с нулевым остатком $\Psi$.`]]},
{id:'C2',tr:'C',rung:2,short:R`$\lambda=-1,-2,-3$`,
 cond:R`$$\dot X=AX$$ $$A=${pm('-2&1&-1','1&-2&1','-1&-1&-2')}.$$ Найти общее решение и исследовать устойчивость нулевого решения.`,hide:3,
 steps:[
 ["Характеристическое уравнение",R`Раскрываем $\det(A-\lambda E)$ по первой строке. Обозначим этот определитель $\Delta$: $$\begin{aligned}\Delta&=(-2-\lambda)((-2-\lambda)^2+1)\\&\quad+(1+\lambda)+(3+\lambda)\\&=-(\lambda^3+6\lambda^2+11\lambda+6).\end{aligned}$$ При $\lambda=-1$ многочлен равен нулю. Деление на $\lambda+1$ даёт $$\begin{aligned}\Delta&=-(\lambda+1)(\lambda^2+5\lambda+6)\\&=-(\lambda+1)(\lambda+2)(\lambda+3).\end{aligned}$$ Корни $-1,-2,-3$.`,''],
 [R`$\lambda=-1$`,R`Решаем $(A+E)\mathbf v=0$: $$A+E=\begin{pmatrix}-1&1&-1\\1&-1&1\\-1&-1&-1\end{pmatrix}.$$ Первые две строки пропорциональны. $$\begin{cases}-x+y-z=0,&(1)\\-x-y-z=0.&(2)\end{cases}$$ $(1)-(2)$: $2y=0$. Из $(1)$: $z=-x$. Берём $x=1$: $\mathbf v_1=(1,0,-1)^T$.`,''],
 [R`$\lambda=-2$`,R`Решаем $(A+2E)\mathbf v=0$. $$\begin{cases}y-z=0,\\x+z=0,\\-x-y=0.\end{cases}$$ Берём $z=1$, тогда $y=1$, $x=-1$: $\mathbf v_2=(-1,1,1)^T$.`,''],
 [R`$\lambda=-3$`,R`Решаем $(A+3E)\mathbf v=0$. $$\begin{cases}x+y-z=0,&(1)\\x+y+z=0.&(2)\end{cases}$$ $(2)-(1)$: $2z=0$. Из $(1)$: $y=-x$. Берём $x=1$: $\mathbf v_3=(1,-1,0)^T$ (третья строка также выполнена). Для каждого вещественного собственного значения и вектора решение $X_k=e^{\lambda_k t}\mathbf v_k$. Суммируем независимые решения с произвольными постоянными.`,''],
 ["Ответ",R`$$\begin{aligned}X&=C_1e^{-t}\begin{pmatrix}1\\0\\-1\end{pmatrix}\\&+C_2e^{-2t}\begin{pmatrix}-1\\1\\1\end{pmatrix}\\&+C_3e^{-3t}\begin{pmatrix}1\\-1\\0\end{pmatrix}.\end{aligned}$$ Все $\lambda&lt;0$ ⇒ <b>асимптотически устойчиво</b>.`,'']]},
{id:'C3',tr:'C',rung:3,short:R`$\lambda=-1,\ -1\pm i$`,
 cond:R`$$\dot X=AX$$ $$A=${pm('-1&0&0','1&-1&1','-1&-1&-1')}.$$ Найти общее решение и исследовать устойчивость нулевого решения.`,hide:3,
 steps:[
 ["Характеристическое уравнение",R`Раскрываем по первой строке: $(-1-\lambda)\bigl((\lambda+1)^2+1\bigr)=0$.`,"Строка или столбец с нулями — раскрывай по ней."],
 ["Корни",R`$\lambda_1=-1$, $\lambda_{2,3}=-1\pm i$.`,''],
 [R`$\lambda=-1$`,R`$A+E=\begin{pmatrix}0&0&0\\1&0&1\\-1&-1&0\end{pmatrix}$: $x+z=0$, $x+y=0$: $\mathbf v_1=(1,-1,-1)^T$.`,''],
 [R`$\lambda=-1+i$`,R`Решаем $(A-(-1+i)E)\mathbf v=0$. Матрица системы: $$\begin{pmatrix}-i&0&0\\1&-i&1\\-1&-1&-i\end{pmatrix}.$$ Первая строка: $x=0$. Вторая: $z=iy$. При $y=1$ третья строка $-y-iz=0$ также выполнена. Значит, $\mathbf v=(0,1,i)^T$, $\mathbf a=(0,1,0)^T$, $\mathbf b=(0,0,1)^T$. Из $e^{(\alpha+i\beta)t}(\mathbf a+i\mathbf b)$ берём вещественную и мнимую части: $$e^{\alpha t}(\mathbf a\cos\beta t-\mathbf b\sin\beta t),$$ $$e^{\alpha t}(\mathbf a\sin\beta t+\mathbf b\cos\beta t).$$`,''],
 ["Ответ",R`$$\begin{aligned}X&=C_1e^{-t}\begin{pmatrix}1\\-1\\-1\end{pmatrix}\\&+C_2e^{-t}\begin{pmatrix}0\\\cos t\\-\sin t\end{pmatrix}\\&+C_3e^{-t}\begin{pmatrix}0\\\sin t\\\cos t\end{pmatrix}.\end{aligned}$$ У всех корней $\operatorname{Re}\lambda=-1&lt;0$ ⇒ <b>асимптотически устойчиво</b>.`,'']]},
{id:'C4',tr:'C',rung:3,short:"кратный корень, два вектора",
 cond:R`$$\dot X=AX$$ $$A=${pm('0&1&1','1&0&1','1&1&0')}.$$ Найти общее решение и исследовать устойчивость нулевого решения.`,hide:3,
 steps:[
 ["Характеристическое уравнение",R`Обозначим $\Delta=\det(A-\lambda E)$. Раскрываем по первой строке: $$\begin{aligned}\Delta&=-\lambda(\lambda^2-1)\\&\quad+(\lambda+1)+(1+\lambda)\\&=-\lambda^3+3\lambda+2\\&=-(\lambda-2)(\lambda+1)^2.\end{aligned}$$ Корни $2$ и $-1$ (кратности 2).`,R`Проверь $\lambda=-1$: $1-3+2=0$.`],
 [R`$\lambda=2$`,R`$(A-2E)\mathbf v=0$: $$\begin{cases}-2x+y+z=0,&(1)\\x-2y+z=0,&(2)\\x+y-2z=0.&(3)\end{cases}$$ $(1)-(2)$: $-3x+3y=0$, значит $x=y$. Из $(1)$: $z=x$. Выбираем $x=1$: $\mathbf v_1=(1,1,1)^T$.`,''],
 [R`$\lambda=-1$, кратность 2`,R`$A+E$ — три одинаковые строки $(1,1,1)$, ранг 1. Остаётся $x+y+z=0$, то есть $x=-y-z$. Два свободных параметра: при $(y,z)=(-1,0)$ и $(0,-1)$ получаем $\mathbf v_2=(1,-1,0)^T$, $\mathbf v_3=(1,0,-1)^T$. Для каждого вещественного собственного значения и вектора решение $X_k=e^{\lambda_k t}\mathbf v_k$. Суммируем независимые решения с произвольными постоянными.`,R`Векторов столько же, сколько кратность, — множители $t$ не нужны.`],
 ["Ответ",R`$$\begin{aligned}X&=C_1e^{2t}\begin{pmatrix}1\\1\\1\end{pmatrix}\\&+C_2e^{-t}\begin{pmatrix}1\\-1\\0\end{pmatrix}\\&+C_3e^{-t}\begin{pmatrix}1\\0\\-1\end{pmatrix}.\end{aligned}$$ $\lambda=2&gt;0$ ⇒ <b>неустойчиво</b>.`,'']]},
{id:'C5',tr:'C',rung:4,short:"кратный корень, один вектор",
 cond:R`$$\dot X=AX$$ $$A=${pm('-1&1&0','1&-2&1','0&-1&-1')}.$$ Найти общее решение и исследовать устойчивость нулевого решения.`,hide:99,
 steps:[
 ["Характеристическое уравнение",R`Обозначим $\Delta=\det(A-\lambda E)$. Раскрываем по первой строке: $$\begin{aligned}\Delta&=-(1+\lambda)\\&\quad\cdot\bigl((2+\lambda)(1+\lambda)+1\bigr)\\&\quad+(1+\lambda)\\&=-(\lambda+1)^2(\lambda+2).\end{aligned}$$ Корни $-2$ и $-1$ (кратности 2).`,''],
 [R`$\lambda=-2$`,R`$(A+2E)\mathbf w=0$: $$\begin{cases}x+y=0,\\x+z=0,\\-y+z=0.\end{cases}$$ При $x=1$: $y=z=-1$, значит $\mathbf w=(1,-1,-1)^T$.`,''],
 [R`$\lambda=-1$`,R`$(A+E)\mathbf v_0=0$: $$A+E=\begin{pmatrix}0&1&0\\1&-1&1\\0&-1&0\end{pmatrix}.$$ Из строк: $y=0$, $x+z=0$. При $x=1$ получаем единственное направление $\mathbf v_0=(1,0,-1)^T$. Корень кратности 2, а независимый собственный вектор один: нужен присоединённый вектор.`,''],
 ["Присоединённый вектор",R`$(A+E)\mathbf v_1=\mathbf v_0$: $$\begin{cases}y=1,\\x-y+z=0,\\-y=-1.\end{cases}$$ Получаем $y=1$, $x+z=1$. Выберем $z=0$, тогда $x=1$ и $\mathbf v_1=(1,1,0)^T$. Для цепочки $(A-\lambda E)\mathbf v_1=\mathbf v_0$ два независимых решения: $$e^{\lambda t}\mathbf v_0,\qquad e^{\lambda t}(t\mathbf v_0+\mathbf v_1).$$ Здесь $\lambda=-1$.`,R`Как на лекции: искать $e^{-t}(\boldsymbol\alpha_0+\boldsymbol\alpha_1t)$ и сравнивать коэффициенты — то же самое.`],
 ["Ответ",R`$$\begin{aligned}X&=C_1e^{-2t}\begin{pmatrix}1\\-1\\-1\end{pmatrix}\\&+C_2e^{-t}\begin{pmatrix}1\\0\\-1\end{pmatrix}\\&+C_3e^{-t}\begin{pmatrix}t+1\\1\\-t\end{pmatrix}.\end{aligned}$$ Все $\operatorname{Re}\lambda&lt;0$ ⇒ <b>асимптотически устойчиво</b>; $te^{-t}\to0$, жорданова клетка не мешает.`,'']]},
{id:'C6',tr:'C',rung:4,short:R`$\lambda=0,\ \pm i$`,
 cond:R`$$\dot X=AX$$ $$A=${pm('0&-1&1','1&-1&0','-1&0&1')}.$$ Найти общее решение и исследовать устойчивость нулевого решения.`,hide:99,
 steps:[
 ["Характеристическое уравнение",R`Обозначим $\Delta=\det(A-\lambda E)$. Раскрываем определитель: $$\begin{aligned}\Delta&=-\lambda(-1-\lambda)(1-\lambda)\\&\quad+(1-\lambda)+(-1-\lambda)\\&=-\lambda^3-\lambda\\&=-\lambda(\lambda^2+1).\end{aligned}$$ Корни $0$, $\pm i$.`,''],
 [R`$\lambda=0$`,R`$A\mathbf v=0$: $$\begin{cases}-y+z=0,\\x-y=0,\\-x+z=0.\end{cases}$$ Значит, $x=y=z$. При $x=1$ получаем $\mathbf v_1=(1,1,1)^T$.`,''],
 [R`$\lambda=i$`,R`$(A-iE)\mathbf v=0$: $$\begin{cases}-ix-y+z=0,\\x-(1+i)y=0,\\-x+(1-i)z=0.\end{cases}$$ Берём $z=1$: из третьей строки $x=1-i$, из второй $y=(1-i)/(1+i)=-i$. Первая строка также выполнена. $\mathbf v=(1-i,-i,1)^T$: $\mathbf a=(1,0,1)^T$, $\mathbf b=(-1,-1,0)^T$. Из $e^{(\alpha+i\beta)t}(\mathbf a+i\mathbf b)$ берём вещественную и мнимую части: $$e^{\alpha t}(\mathbf a\cos\beta t-\mathbf b\sin\beta t),$$ $$e^{\alpha t}(\mathbf a\sin\beta t+\mathbf b\cos\beta t).$$`,''],
 ["Ответ",R`$$\begin{aligned}X&=C_1\begin{pmatrix}1\\1\\1\end{pmatrix}\\&+C_2\begin{pmatrix}\cos t+\sin t\\\sin t\\\cos t\end{pmatrix}\\&+C_3\begin{pmatrix}\sin t-\cos t\\-\cos t\\\sin t\end{pmatrix}.\end{aligned}$$ $\operatorname{Re}\lambda\le0$, корни $0$, $\pm i$ простые ⇒ <b>устойчиво, но не асимптотически</b>: решения ограничены, но $C_1(1,1,1)^T$ к нулю не стремится.`,"Для нелинейной системы с такой линейной частью теорема Ляпунова ответа не даёт."]]},
{id:'D1',tr:'D',rung:1,short:R`$\dot x=y,\ \dot y=\sin(x+y)$`,
 cond:R`$$\dot x=y,\qquad \dot y=\sin(x+y).$$ Найти все положения равновесия и исследовать их устойчивость. (Пример с лекции 13.)`,
 steps:[
 ["Особые точки",R`$y=0$, $\sin x=0$: $(\pi k,0)$, $k\in\mathbb Z$.`,''],
 [R`Точка $(0,0)$`,R`Вблизи $(0,0)$, $\sin(x+y)=x+y+o(\|X\|)$. Линеаризация: $\dot x=y$, $\dot y=x+y$. Поэтому $$A=\begin{pmatrix}0&1\\1&1\end{pmatrix},$$ $$\det(A-\lambda E)=\lambda^2-\lambda-1.$$ Корни $\lambda=\frac{1\pm\sqrt5}{2}$. По теореме Ляпунова по первому приближению один положительный корень означает неустойчивость (седло).`,''],
 [R`Точка $(\pi,0)$: сдвиг`,R`$u=x-\pi$, тогда $\dot u=y$, $$\begin{aligned}\dot y&=\sin(\pi+u+y)\\&=-\sin(u+y)\\&=-(u+y)+o(\|(u,y)\|).\end{aligned}$$ Линеаризованная матрица: $$A=\begin{pmatrix}0&1\\-1&-1\end{pmatrix}.$$`,R`Сдвиг нужен, потому что теорема Ляпунова — про нулевое решение. Короче: якобиан в точке, $\partial_x\sin(x+y)=\cos(x+y)=-1$ при $(\pi,0)$ — та же матрица.`],
 [R`Точка $(\pi,0)$: вывод`,R`$\det(A-\lambda E)=\lambda^2+\lambda+1=0$, откуда $\lambda=\frac{-1\pm i\sqrt3}{2}$. У обоих корней $\operatorname{Re}\lambda=-\frac12&lt;0$ ⇒ асимптотическая устойчивость (фокус).`,''],
 ["Все точки",R`Из периода $2\pi$ следует: $(\pi k,0)$ при чётном $k$ имеет ту же линейную часть, что $(0,0)$; при нечётном — что $(\pi,0)$.`,''],
 ["Ответ",R`Все положения равновесия $(\pi k,0)$, $k\in\mathbb Z$: при чётном $k$ — <b>неустойчивы</b>, при нечётном — <b>асимптотически устойчивы</b>.`,'']]},
{id:'D2',tr:'D',rung:2,short:R`$\dot x=y,\ \dot y=x-x^3-y$`,
 cond:R`$$\dot x=y,\qquad \dot y=x-x^3-y.$$ Найти все положения равновесия и исследовать их устойчивость.`,hide:2,
 steps:[
 ["Особые точки",R`$y=0$, $x(1-x^2)=0$: $(0,0)$, $(1,0)$, $(-1,0)$.`,''],
 ["Якобиан",R`Для $\dot X=f(X)$ матрица линеаризации в равновесии $X^*$ — $J(X^*)=(\partial f_i/\partial x_j)$. Здесь $$J(x,y)=\begin{pmatrix}0&1\\1-3x^2&-1\end{pmatrix}.$$ В каждой точке решаем $\det(J-\lambda E)=0$.`,''],
 [R`$(0,0)$`,R`$J=\begin{pmatrix}0&1\\1&-1\end{pmatrix}$, $\lambda^2+\lambda-1=0$, $\lambda=\frac{-1\pm\sqrt5}2$, один корень $&gt;0$ ⇒ <b>неустойчиво</b>.`,''],
 [R`$(\pm1,0)$`,R`$J=\begin{pmatrix}0&1\\-2&-1\end{pmatrix}$, $\lambda^2+\lambda+2=0$, откуда $\lambda=\frac{-1\pm i\sqrt7}{2}$. Обе точки асимптотически устойчивы, так как обе вещественные части отрицательны.`,''],
 ["Ответ",R`$(0,0)$ — <b>неустойчиво</b>; $(1,0)$ и $(-1,0)$ — <b>асимптотически устойчивы</b>.`,'']]},
{id:'D3',tr:'D',rung:3,short:"линейная с постоянным членом",
 cond:R`$$\begin{cases}\dot x=-2x+y-z+2,\\\dot y=x-2y+z,\\\dot z=-x-y-2z+4.\end{cases}$$ Найти положение равновесия и исследовать его устойчивость.`,hide:3,
 steps:[
 ["Положение равновесия",R`При равновесии все производные равны нулю: $$\begin{cases}-2x+y-z=-2,&(1)\\x-2y+z=0,&(2)\\-x-y-2z=-4.&(3)\end{cases}$$ Из $(2)$: $z=2y-x$. В $(1)$ получаем $x+y=2$, в $(3)$ — $x-5y=-4$. Вычитаем: $6y=6$, откуда $y=1$, $x=1$, $z=1$. Единственная точка $X^*=(1,1,1)^T$.`,''],
 ["Сдвиг",R`$X=X^*+Y$: $\dot Y=AY$ — постоянный член исчез, матрица та же.`,R`У линейной системы сдвиг не меняет $A$, поэтому устойчивость видна по $A$ сразу.`],
 ["Корни",R`Матрица после сдвига: $$A=\begin{pmatrix}-2&1&-1\\1&-2&1\\-1&-1&-2\end{pmatrix}.$$ Раскрывая определитель (как в C2), $$\det(A-\lambda E)=-(\lambda+1)(\lambda+2)(\lambda+3).$$ Корни $-1,-2,-3$.`,''],
 ["Ответ",R`Единственное положение равновесия $X^*=(1,1,1)^T$ <b>асимптотически устойчиво</b>, поскольку все собственные значения матрицы $A$ отрицательны.`,'']]},
{id:'D4',tr:'D',rung:4,short:R`$3\times3$, два равновесия`,
 cond:R`$$\dot x=y,\quad \dot y=z,\quad \dot z=-x-2y-2z+x^2.$$ Найти все положения равновесия и исследовать их устойчивость.`,hide:99,
 steps:[
 ["Особые точки",R`$y=z=0$, $x^2-x=0$: $O(0,0,0)$, $P(1,0,0)$.`,''],
 [R`Точка $O$`,R`$x^2=o(\|X\|)$, $A=\begin{pmatrix}0&1&0\\0&0&1\\-1&-2&-2\end{pmatrix}$. Обозначим $\Delta=\det(A-\lambda E)$: $$\begin{aligned}\Delta&=-(\lambda^3+2\lambda^2+2\lambda+1)\\&=-(\lambda+1)(\lambda^2+\lambda+1).\end{aligned}$$ Корни $-1$, $\frac{-1\pm i\sqrt3}2$ ⇒ <b>асимптотически устойчиво</b>.`,''],
 [R`Точка $P$: сдвиг`,R`$u=x-1$: $-x+x^2=-(u+1)+(u+1)^2=u+u^2$. Линейная часть: $\dot u=y$, $\dot y=z$, $\dot z=u-2y-2z$.`,''],
 [R`Точка $P$: вывод`,R`Линеаризованная матрица в $P$: $$A=\begin{pmatrix}0&1&0\\0&0&1\\1&-2&-2\end{pmatrix}.$$ Характеристический многочлен (с точностью до знака) $f(\lambda)=\lambda^3+2\lambda^2+2\lambda-1$. $f(0)=-1&lt;0$, $f(1)=4&gt;0$, значит есть корень $\lambda\in(0,1)$. Поэтому $P$ неустойчиво.`,"Корни искать не нужно: достаточно одного положительного."],
 ["Ответ",R`$O(0,0,0)$ — <b>асимптотически устойчиво</b>. $P(1,0,0)$ — <b>неустойчиво</b>.`,'']]}
];
const X=[
{id:'E1',tr:'E',rung:4,short:R`$x^2y''+5xy'+13y=0$`,
 cond:R`Найти общее решение уравнения методом Эйлера. $$x^2y''+5xy'+13y=0,\qquad x\ne0.$$`,
 steps:[
 [R`Замена $t=\ln|x|$`,R`Положим $t=\ln|x|$, тогда $xy'=\dot y$, $x^2y''=\ddot y-\dot y$. $\ddot y-\dot y+5\dot y+13y=0\;\Rightarrow\;\ddot y+4\dot y+13y=0$.`,''],
 ["Корни",R`$\lambda^2+4\lambda+13=(\lambda+2)^2+9=0$, откуда $\lambda=-2\pm3i$. Поэтому $y=e^{-2t}(C_1\cos3t+C_2\sin3t)$.`,''],
 ["Ответ",R`$$\begin{aligned}y&=\frac{C_1}{x^2}\cos(3\ln|x|)\\&\quad+\frac{C_2}{x^2}\sin(3\ln|x|).\end{aligned}$$ Константы на положительной и отрицательной полуосях выбираются независимо.`,'']]},
{id:'E2',tr:'E',rung:4,short:R`$x^3y'''-3x^2y''+6xy'-6y=0$`,
 cond:R`Найти общее решение уравнения методом Эйлера. $$x^3y'''-3x^2y''+6xy'-6y=0,\qquad x\ne0.$$`,
 steps:[
 ["Операторы",R`Замена $t=\ln|x|$, обозначим $D=\frac d{dt}$. Тогда $xy'=Dy$, $x^2y''=D(D-1)y$, $x^3y'''=D(D-1)(D-2)y$.`,''],
 [R`Уравнение по $t$`,R`После подстановки: $$\begin{aligned}&D(D-1)(D-2)y\\&\quad-3D(D-1)y+6Dy-6y=0.\end{aligned}$$ Характеристическое уравнение: $$\lambda^3-6\lambda^2+11\lambda-6=0.$$ Подбором $\lambda=1$ — корень. Делим на $\lambda-1$: $$\begin{aligned}(\lambda-1)(\lambda^2-5\lambda+6)&=0,\\(\lambda-1)(\lambda-2)(\lambda-3)&=0.\end{aligned}$$ Значит, $y=C_1e^t+C_2e^{2t}+C_3e^{3t}$.`,''],
 ["Ответ",R`$$y=C_1|x|+C_2x^2+C_3|x|^3.$$ Константы на положительной и отрицательной полуосях выбираются независимо.`,'']]},
{"id":"E3","tr":"E","rung":4,"short":"$x^2y''-3xy'=0$","cond":"$$x^2y''-3xy'=0,\\qquad x\\ne0.$$ Найти общее решение понижением порядка.",
 "steps":[
  ["Замена","$p=y'$, $p'=y''$: $x^2p'-3xp=0$.",""],
  ["Решить уравнение для $p$","При $p\\ne0$: $\\frac{dp}{p}=3\\frac{dx}{x}$, $\\ln|p|=3\\ln|x|+C$, откуда $p=C_1x^3$.","$p=0$ тоже решение и даёт постоянное $y$; оно включено при $C=0$."],
  ["Интегрировать","$y=\\int C_1x^3\\,dx=\\frac{C_1x^4}{4}+C_2$.","Множитель $1/4$ включаем в произвольную постоянную."],
  ["Ответ","$$y=C_1x^4+C_2.$$ Константы на положительной и отрицательной полуосях выбираются независимо.",""]
 ]},
{id:'F1',tr:'F',rung:4,short:R`$3\times3$, вещественные корни`,
 cond:R`$$\dot X=AX$$ $$A=${pm('1&2&0','0&-1&0','1&1&2')}.$$ Найти общее решение и исследовать устойчивость нулевого решения.`,
 steps:[
 ["Характеристическое уравнение",R`Раскрываем по второй строке: $(-1-\lambda)\bigl((1-\lambda)(2-\lambda)\bigr)=0$.`,''],
 ["Корни и векторы",R`Корни $2$, $1$, $-1$. Для каждого решаем $(A-\lambda E)\mathbf v=0$. При $\lambda=2$: система даёт $y=0$, $x=0$, свободно $z=1$, $\mathbf v_1=(0,0,1)^T$. При $\lambda=1$: $y=0$, $x+z=0$, берём $x=1$, $\mathbf v_2=(1,0,-1)^T$. При $\lambda=-1$: $2x+2y=0$, $x+y+3z=0$, откуда $y=-x$, $z=0$, берём $x=1$, $\mathbf v_3=(1,-1,0)^T$. Для каждого вещественного собственного значения и вектора решение $X_k=e^{\lambda_k t}\mathbf v_k$. Суммируем независимые решения с произвольными постоянными.`,''],
 ["Ответ",R`$$\begin{aligned}X&=C_1e^{2t}\begin{pmatrix}0\\0\\1\end{pmatrix}\\&+C_2e^{t}\begin{pmatrix}1\\0\\-1\end{pmatrix}\\&+C_3e^{-t}\begin{pmatrix}1\\-1\\0\end{pmatrix}.\end{aligned}$$ Есть $\lambda&gt;0$ ⇒ <b>неустойчиво</b>.`,'']]},
{id:'F2',tr:'F',rung:4,short:R`$3\times3$, $\lambda=-1,\ 1\pm2i$`,
 cond:R`$$\dot X=AX$$ $$A=${pm('-1&0&0','2&1&2','-2&-2&1')}.$$ Найти общее решение и исследовать устойчивость нулевого решения.`,
 steps:[
 ["Характеристическое уравнение",R`По первой строке: $(-1-\lambda)\bigl((1-\lambda)^2+4\bigr)=0$: $\lambda=-1$, $1\pm2i$.`,''],
 [R`$\lambda=-1$`,R`$(A+E)\mathbf v=0$: $$\begin{cases}2x+2y+2z=0,&(1)\\-2x-2y+2z=0.&(2)\end{cases}$$ $(1)+(2)$: $4z=0$. Из $(1)$: $y=-x$. Берём $x=1$: $\mathbf v_1=(1,-1,0)^T$.`,''],
 [R`$\lambda=1+2i$`,R`$(A-(1+2i)E)\mathbf v=0$: $$\begin{cases}(-2-2i)x=0,\\2x-2iy+2z=0,\\-2x-2y-2iz=0.\end{cases}$$ Из первой строки $x=0$, из третьей $y=-iz$. При $z=1$ вторая строка также выполнена. Поэтому $\mathbf v=(0,-i,1)^T$, $\mathbf a=(0,0,1)^T$, $\mathbf b=(0,-1,0)^T$. Из $e^{(\alpha+i\beta)t}(\mathbf a+i\mathbf b)$ берём вещественную и мнимую части: $$e^{\alpha t}(\mathbf a\cos\beta t-\mathbf b\sin\beta t),$$ $$e^{\alpha t}(\mathbf a\sin\beta t+\mathbf b\cos\beta t).$$`,''],
 ["Ответ",R`$$\begin{aligned}X&=C_1e^{-t}\begin{pmatrix}1\\-1\\0\end{pmatrix}\\&+C_2e^{t}\begin{pmatrix}0\\\sin2t\\\cos2t\end{pmatrix}\\&+C_3e^{t}\begin{pmatrix}0\\-\cos2t\\\sin2t\end{pmatrix}.\end{aligned}$$ $\operatorname{Re}\lambda=1&gt;0$ у пары комплексных ⇒ <b>неустойчиво</b>.`,R`Ловушка: вещественный корень отрицательный, но решает знак $\operatorname{Re}$ у всех корней.`]]},
{id:'F3',tr:'F',rung:4,short:R`$3\times3$, $\lambda=-2,\ -1\pm2i$`,
 cond:R`$$\dot X=AX$$ $$A=${pm('-1&0&-2','-2&-2&-1','2&0&-1')}.$$ Найти общее решение и исследовать устойчивость нулевого решения.`,
 steps:[
 ["Характеристическое уравнение",R`По второму столбцу: $(-2-\lambda)\bigl((1+\lambda)^2+4\bigr)=0$: $\lambda=-2$, $-1\pm2i$.`,''],
 [R`$\lambda=-2$`,R`$(A+2E)\mathbf v=0$: первая строка $x-2z=0$, третья $2x+z=0$. Значит, $x=z=0$, параметр $y$ свободен. При $y=1$ получаем $\mathbf v_1=(0,1,0)^T$.`,''],
 [R`$\lambda=-1+2i$`,R`$(A-(-1+2i)E)\mathbf v=0$: $$\begin{cases}-2ix-2z=0,\\-2x-(1+2i)y-z=0,\\2x-2iz=0.\end{cases}$$ При $z=1$ из третьей строки $x=i$, из второй $y=(-2i-1)/(1+2i)=-1$. Первая строка также выполнена. Значит, $\mathbf v=(i,-1,1)^T$, $\mathbf a=(0,-1,1)^T$, $\mathbf b=(1,0,0)^T$. Из $e^{(\alpha+i\beta)t}(\mathbf a+i\mathbf b)$ берём вещественную и мнимую части: $$e^{\alpha t}(\mathbf a\cos\beta t-\mathbf b\sin\beta t),$$ $$e^{\alpha t}(\mathbf a\sin\beta t+\mathbf b\cos\beta t).$$`,''],
 ["Ответ",R`$$\begin{aligned}X&=C_1e^{-2t}\begin{pmatrix}0\\1\\0\end{pmatrix}\\&+C_2e^{-t}\begin{pmatrix}-\sin2t\\-\cos2t\\\cos2t\end{pmatrix}\\&+C_3e^{-t}\begin{pmatrix}\cos2t\\-\sin2t\\\sin2t\end{pmatrix}.\end{aligned}$$ Все $\operatorname{Re}\lambda&lt;0$ ⇒ <b>асимптотически устойчиво</b>.`,'']]},
{id:'F4',tr:'F',rung:4,short:R`$3\times3$, $\lambda=0$ кратный`,
 cond:R`$$\dot X=AX$$ $$A=${pm('0&-1&1','1&-1&0','1&-1&0')}.$$ Найти общее решение и исследовать устойчивость нулевого решения.`,
 steps:[
 ["Характеристическое уравнение",R`Обозначим $\Delta=\det(A-\lambda E)$. Раскрываем по первой строке: $$\begin{aligned}\Delta&=-\lambda^2(1+\lambda)-\lambda+\lambda\\&=-\lambda^2(\lambda+1).\end{aligned}$$ Корни $0$ (кратности 2) и $-1$.`,''],
 [R`$\lambda=-1$`,R`$(A+E)\mathbf v=0$: из второй строки $x=0$, из первой $-y+z=0$. Берём $y=1$, тогда $z=1$ (третья строка также выполнена): $\mathbf v=(0,1,1)^T$.`,''],
 [R`$\lambda=0$`,R`$A\mathbf v_0=0$: $-y+z=0$, $x-y=0$; третья строка повторяет вторую. Один независимый вектор: $\mathbf v_0=(1,1,1)^T$. Для двукратного корня нужен присоединённый вектор. Решаем $A\mathbf v_1=\mathbf v_0$: $$\begin{cases}-y+z=1,\\x-y=1.\end{cases}$$ Выберем $y=0$, тогда $x=z=1$: $\mathbf v_1=(1,0,1)^T$. Решения для $\lambda=0$: $\mathbf v_0$ и $t\mathbf v_0+\mathbf v_1$.`,''],
 ["Ответ",R`$$\begin{aligned}X&=C_1\begin{pmatrix}1\\1\\1\end{pmatrix}\\&+C_2\begin{pmatrix}t+1\\t\\t+1\end{pmatrix}\\&+C_3e^{-t}\begin{pmatrix}0\\1\\1\end{pmatrix}.\end{aligned}$$ $\operatorname{Re}\lambda\le0$, но у $\lambda=0$ жорданова клетка размера 2: решение $t\mathbf v_0+\mathbf v_1$ растёт ⇒ <b>неустойчиво</b>.`,"Ловушка: положительных корней нет, а система всё равно неустойчива (К19, лекция 13)."]]},
{id:'F5',tr:'F',rung:4,short:"нелинейная, два равновесия",
 cond:R`$$\begin{cases}\dot x=y,\\\dot y=z,\\\dot z=-2x-y-2z+2x^2.\end{cases}$$ Найти все положения равновесия и исследовать их устойчивость по первому приближению.`,
 steps:[
 ["Особые точки",R`$y=z=0$, $2x(x-1)=0$: $O(0,0,0)$, $P(1,0,0)$.`,''],
 [R`Точка $O$`,R`Линейная часть в $O$: $\dot x=y$, $\dot y=z$, $\dot z=-2x-y-2z$. Матрица $$A=\begin{pmatrix}0&1&0\\0&0&1\\-2&-1&-2\end{pmatrix}.$$ Характеристическое уравнение: $$\begin{aligned}\lambda^3+2\lambda^2+\lambda+2&=0,\\(\lambda+2)(\lambda^2+1)&=0.\end{aligned}$$ Корни $-2$, $\pm i$.`,''],
 [R`Точка $O$: вывод`,R`Есть $\operatorname{Re}\lambda=0$ и нет положительных — <b>теорема Ляпунова по первому приближению ответа не даёт</b>.`,R`Ни устойчивость, ни неустойчивость нелинейной системы в точке $O$ этим методом не установлены. Для окончательного ответа нужен другой метод.`],
 [R`Точка $P$`,R`$u=x-1$, тогда $-2x+2x^2=2u+2u^2$. Линейная часть: $\dot u=y$, $\dot y=z$, $\dot z=2u-y-2z$. $$A=\begin{pmatrix}0&1&0\\0&0&1\\2&-1&-2\end{pmatrix}.$$ Характеристический многочлен $f(\lambda)=\lambda^3+2\lambda^2+\lambda-2$. $f(0)=-2&lt;0$, $f(1)=2&gt;0$ ⇒ есть положительный корень. По теореме Ляпунова $P$ неустойчиво.`,''],
 ["Ответ",R`$O(0,0,0)$ — <b>по первому приближению устойчивость не определяется</b>. $P(1,0,0)$ — <b>неустойчиво</b>.`,'']]}
];
