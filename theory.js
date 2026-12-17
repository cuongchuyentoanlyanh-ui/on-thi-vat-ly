window.THEORY = [
{
  id: 'nhiet',
  title: 'Chương 1: Vật lí nhiệt',
  sections: [
    {
      id: 'n1',
      title: '1. Mô hình động học phân tử & Cấu trúc chất',
      html: `
<p><b>Ba nội dung cốt lõi của mô hình động học phân tử:</b></p>
<ul>
  <li>Vật chất cấu tạo từ rất nhiều hạt rất nhỏ gọi là phân tử; giữa chúng có khoảng cách.</li>
  <li>Các phân tử chuyển động hỗn loạn không ngừng (chuyển động nhiệt). Nhiệt độ càng cao, tốc độ chuyển động nhiệt trung bình càng lớn.</li>
  <li>Giữa các phân tử có lực hút và lực đẩy (lực tương tác phân tử).</li>
</ul>
<div class="fig-box">
  <figure>
    <svg viewBox="0 0 640 190" width="640" height="190" xmlns="http://www.w3.org/2000/svg">
      <!-- Solid -->
      <rect x="12" y="14" width="186" height="140" rx="10" fill="#edf2ff" stroke="#3b5bdb" stroke-width="2"/>
      <text x="105" y="175" text-anchor="middle" font-size="14" font-weight="700" fill="#1e2433">Thể rắn (trật tự, dao động)</text>
      <g fill="#3b5bdb" stroke="#748ffc" stroke-width="1.5">
        <line x1="48" y1="48" x2="162" y2="48"/><line x1="48" y1="84" x2="162" y2="84"/><line x1="48" y1="120" x2="162" y2="120"/>
        <line x1="48" y1="48" x2="48" y2="120"/><line x1="86" y1="48" x2="86" y2="120"/><line x1="124" y1="48" x2="124" y2="120"/><line x1="162" y1="48" x2="162" y2="120"/>
        <circle cx="48" cy="48" r="10"/><circle cx="86" cy="48" r="10"/><circle cx="124" cy="48" r="10"/><circle cx="162" cy="48" r="10"/>
        <circle cx="48" cy="84" r="10"/><circle cx="86" cy="84" r="10"/><circle cx="124" cy="84" r="10"/><circle cx="162" cy="84" r="10"/>
        <circle cx="48" cy="120" r="10"/><circle cx="86" cy="120" r="10"/><circle cx="124" cy="120" r="10"/><circle cx="162" cy="120" r="10"/>
      </g>
      <path d="M36 42 Q40 36 44 42 M166 126 Q170 132 174 126" stroke="#e03131" fill="none" stroke-width="1.5"/>
      <!-- Liquid -->
      <rect x="227" y="14" width="186" height="140" rx="10" fill="#ebfbee" stroke="#2f9e44" stroke-width="2"/>
      <path d="M229 58 Q260 50 290 58 T350 58 T411 58 L411 152 L229 152 Z" fill="#d3f9d8" opacity=".6"/>
      <text x="320" y="175" text-anchor="middle" font-size="14" font-weight="700" fill="#1e2433">Thể lỏng (gần nhau, trượt lên nhau)</text>
      <g fill="#2f9e44">
        <circle cx="255" cy="82" r="9"/><circle cx="285" cy="74" r="9"/><circle cx="318" cy="86" r="9"/><circle cx="352" cy="76" r="9"/><circle cx="384" cy="84" r="9"/>
        <circle cx="268" cy="112" r="9"/><circle cx="300" cy="108" r="9"/><circle cx="334" cy="116" r="9"/><circle cx="368" cy="106" r="9"/>
        <circle cx="252" cy="136" r="9"/><circle cx="288" cy="136" r="9"/><circle cx="322" cy="138" r="9"/><circle cx="356" cy="134" r="9"/><circle cx="390" cy="132" r="9"/>
      </g>
      <path d="M288 64 Q304 54 316 66" stroke="#e03131" fill="none" stroke-width="1.8" marker-end="url(#arr)"/>
      <!-- Gas -->
      <rect x="442" y="14" width="186" height="140" rx="10" fill="#fff4e6" stroke="#f08c00" stroke-width="2"/>
      <text x="535" y="175" text-anchor="middle" font-size="14" font-weight="700" fill="#1e2433">Thể khí (rất xa, hỗn loạn)</text>
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 1 L10 5 L0 9 Z" fill="#e03131"/>
        </marker>
      </defs>
      <g fill="#f08c00">
        <circle cx="475" cy="46" r="7"/><circle cx="562" cy="40" r="7"/><circle cx="515" cy="86" r="7"/><circle cx="595" cy="82" r="7"/><circle cx="480" cy="126" r="7"/><circle cx="568" cy="130" r="7"/>
      </g>
      <g stroke="#e03131" stroke-width="1.8" marker-end="url(#arr)">
        <line x1="482" y1="46" x2="508" y2="34"/>
        <line x1="562" y1="47" x2="546" y2="70"/>
        <line x1="522" y1="86" x2="552" y2="96"/>
        <line x1="588" y1="82" x2="564" y2="66"/>
        <line x1="486" y1="122" x2="510" y2="112"/>
        <line x1="574" y1="126" x2="604" y2="114"/>
      </g>
    </svg>
    <figcaption>Hình 1.1 – Sắp xếp và chuyển động phân tử ở 3 thể của vật chất</figcaption>
  </figure>
</div>
<table>
  <tr><th>Đặc điểm</th><th>Thể rắn</th><th>Thể lỏng</th><th>Thể khí</th></tr>
  <tr><td>Khoảng cách phân tử</td><td>Rất gần (cỡ kích thước phân tử)</td><td>Gần (nhỉnh hơn rắn)*</td><td>Rất xa (gấp hàng chục lần kích thước phân tử)</td></tr>
  <tr><td>Chuyển động phân tử</td><td>Dao động quanh VTCB cố định</td><td>Dao động quanh VTCB luôn thay đổi</td><td>Chuyển động hỗn loạn tự do mọi phía</td></tr>
  <tr><td>Hình dạng &amp; thể tích</td><td>Có hình dạng &amp; thể tích riêng</td><td>Có thể tích riêng, không có hình dạng riêng</td><td>Không có hình dạng &amp; thể tích riêng, dễ nén</td></tr>
</table>
<div class="note"><b>*Lưu ý hay thi:</b> Riêng với <b>nước</b>, khoảng cách trung bình giữa các phân tử ở thể lỏng <b>nhỏ hơn</b> ở thể rắn (nên nước đá có khối lượng riêng nhỏ hơn nước lỏng và nổi trên nước).</div>
`
    },
    {
      id: 'n2',
      title: '2. Sự chuyển thể (Nóng chảy – Hoá hơi)',
      html: `
<div class="fig-box">
  <figure>
    <svg viewBox="0 0 640 210" width="640" height="210" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 Z" fill="#e03131"/></marker>
        <marker id="arBlu" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 Z" fill="#1971c2"/></marker>
      </defs>
      <!-- Left: 6 phase transitions -->
      <rect x="16" y="75" width="76" height="44" rx="10" fill="#edf2ff" stroke="#3b5bdb" stroke-width="2"/>
      <text x="54" y="102" text-anchor="middle" font-weight="700" font-size="14" fill="#1e2433">RẮN</text>
      <rect x="148" y="75" width="76" height="44" rx="10" fill="#ebfbee" stroke="#2f9e44" stroke-width="2"/>
      <text x="186" y="102" text-anchor="middle" font-weight="700" font-size="14" fill="#1e2433">LỎNG</text>
      <rect x="280" y="75" width="76" height="44" rx="10" fill="#fff4e6" stroke="#f08c00" stroke-width="2"/>
      <text x="318" y="102" text-anchor="middle" font-weight="700" font-size="14" fill="#1e2433">KHÍ</text>
      <!-- Top arrows (thu nhiệt) -->
      <line x1="94" y1="86" x2="144" y2="86" stroke="#e03131" stroke-width="2" marker-end="url(#arRed)"/>
      <text x="119" y="79" text-anchor="middle" font-size="11" fill="#e03131" font-weight="700">Nóng chảy</text>
      <line x1="226" y1="86" x2="276" y2="86" stroke="#e03131" stroke-width="2" marker-end="url(#arRed)"/>
      <text x="251" y="79" text-anchor="middle" font-size="11" fill="#e03131" font-weight="700">Hoá hơi</text>
      <path d="M54 73 Q186 12 316 71" fill="none" stroke="#e03131" stroke-width="2" marker-end="url(#arRed)"/>
      <text x="186" y="34" text-anchor="middle" font-size="11" fill="#e03131" font-weight="700">Thăng hoa (thu nhiệt)</text>
      <!-- Bottom arrows (toả nhiệt) -->
      <line x1="146" y1="108" x2="96" y2="108" stroke="#1971c2" stroke-width="2" marker-end="url(#arBlu)"/>
      <text x="121" y="128" text-anchor="middle" font-size="11" fill="#1971c2" font-weight="700">Đông đặc</text>
      <line x1="278" y1="108" x2="228" y2="108" stroke="#1971c2" stroke-width="2" marker-end="url(#arBlu)"/>
      <text x="253" y="128" text-anchor="middle" font-size="11" fill="#1971c2" font-weight="700">Ngưng tụ</text>
      <path d="M318 121 Q186 184 56 123" fill="none" stroke="#1971c2" stroke-width="2" marker-end="url(#arBlu)"/>
      <text x="186" y="176" text-anchor="middle" font-size="11" fill="#1971c2" font-weight="700">Ngưng kết (toả nhiệt)</text>
      <text x="186" y="200" text-anchor="middle" font-size="12" fill="#667085">Đỏ: Thu nhiệt | Xanh: Toả nhiệt</text>

      <!-- Right: heating curve -->
      <line x1="400" y1="175" x2="625" y2="175" stroke="#1e2433" stroke-width="1.8"/>
      <line x1="400" y1="175" x2="400" y2="20" stroke="#1e2433" stroke-width="1.8"/>
      <text x="394" y="28" text-anchor="end" font-size="12" font-weight="700">t (°C)</text>
      <text x="625" y="192" text-anchor="end" font-size="12" font-weight="700">τ (thời gian)</text>
      <!-- Crystalline solid curve -->
      <polyline points="400,160 440,125 495,125 545,62 605,62 622,40" fill="none" stroke="#3b5bdb" stroke-width="3"/>
      <!-- Amorphous solid curve -->
      <path d="M400,160 Q510,120 615,36" fill="none" stroke="#f08c00" stroke-width="2" stroke-dasharray="6,4"/>
      <text x="468" y="117" text-anchor="middle" font-size="11" fill="#3b5bdb" font-weight="700">Nóng chảy</text>
      <text x="575" y="54" text-anchor="middle" font-size="11" fill="#3b5bdb" font-weight="700">Sôi</text>
      <text x="545" y="146" font-size="11" fill="#3b5bdb">— Kết tinh (có tₙc xác định)</text>
      <text x="545" y="162" font-size="11" fill="#f08c00">-- Vô định hình (t tăng liên tục)</text>
    </svg>
    <figcaption>Hình 1.2 – Sơ đồ các quá trình chuyển thể và đồ thị nhiệt độ theo thời gian đun</figcaption>
  </figure>
</div>
<ul>
  <li><b>Chất rắn kết tinh</b> (muối, kim loại, nước đá): có cấu trúc mạng tinh thể, có nhiệt độ nóng chảy xác định; trong suốt quá trình nóng chảy nhiệt độ <b>không đổi</b>.</li>
  <li><b>Chất rắn vô định hình</b> (thuỷ tinh, nhựa, sáp): không có mạng tinh thể, không có nhiệt độ nóng chảy xác định; khi đun mềm dần và nhiệt độ <b>tăng liên tục</b>.</li>
  <li><b>Bay hơi vs Sôi:</b> Bay hơi xảy ra <i>trên mặt thoáng</i> ở <i>mọi nhiệt độ</i> (tốc độ tăng khi nhiệt độ cao, mặt thoáng rộng, gió mạnh, độ ẩm thấp). Sôi xảy ra <i>cả trong lòng và trên mặt thoáng</i> ở nhiệt độ sôi xác định (phụ thuộc bản chất và áp suất mặt thoáng).</li>
</ul>
<div class="note"><b>Bản chất cần nhớ:</b> Trong lúc chất rắn kết tinh đang nóng chảy hoặc chất lỏng đang sôi, dù nhiệt độ không đổi nhưng <b>nội năng vẫn tăng</b>, vì nhiệt lượng cung cấp dùng để phá vỡ liên kết phân tử (tăng thế năng phân tử).</div>
`
    },
    {
      id: 'n3',
      title: '3. Thang nhiệt độ, Nội năng & Định luật I Nhiệt động lực học',
      html: `
<div class="formula">
  <b>Đổi thang nhiệt độ:</b> $T\\text{ (K)} = t\\text{ (°C)} + 273{,}15 \\approx t + 273$ &nbsp;|&nbsp; $\\Delta T\\text{ (K)} = \\Delta t\\text{ (°C)}$<br>
  <b>Định luật I NĐLH:</b> $\\Delta U = A + Q$ &nbsp;(với $U$ là nội năng: tổng động năng và thế năng tương tác phân tử)
</div>
<div class="fig-box">
  <figure>
    <svg viewBox="0 0 640 190" width="640" height="190" xmlns="http://www.w3.org/2000/svg">
      <!-- Thermometer comparison -->
      <rect x="24" y="18" width="230" height="156" rx="10" fill="#f8f9fc" stroke="#cfd4dc"/>
      <text x="139" y="38" text-anchor="middle" font-weight="700" font-size="13">Thang Celsius (°C) &amp; Kelvin (K)</text>
      <line x1="78" y1="54" x2="78" y2="156" stroke="#3b5bdb" stroke-width="6" stroke-linecap="round"/>
      <line x1="184" y1="54" x2="184" y2="156" stroke="#e03131" stroke-width="6" stroke-linecap="round"/>
      <g stroke="#adb5bd" stroke-dasharray="3,3">
        <line x1="78" y1="60" x2="184" y2="60"/>
        <line x1="78" y1="104" x2="184" y2="104"/>
        <line x1="78" y1="152" x2="184" y2="152"/>
      </g>
      <text x="68" y="64" text-anchor="end" font-size="12" font-weight="700">100 °C</text>
      <text x="194" y="64" font-size="12" font-weight="700">373 K</text>
      <text x="131" y="56" text-anchor="middle" font-size="10" fill="#667085">Nước sôi</text>
      <text x="68" y="108" text-anchor="end" font-size="12" font-weight="700">0 °C</text>
      <text x="194" y="108" font-size="12" font-weight="700">273 K</text>
      <text x="131" y="100" text-anchor="middle" font-size="10" fill="#667085">Đá tan</text>
      <text x="68" y="156" text-anchor="end" font-size="12" font-weight="700">−273 °C</text>
      <text x="194" y="156" font-size="12" font-weight="700">0 K</text>
      <text x="131" y="148" text-anchor="middle" font-size="10" fill="#667085">Độ 0 tuyệt đối</text>

      <!-- First law cylinder -->
      <rect x="280" y="18" width="344" height="156" rx="10" fill="#f8f9fc" stroke="#cfd4dc"/>
      <text x="452" y="38" text-anchor="middle" font-weight="700" font-size="13">Quy ước dấu Định luật I: ΔU = A + Q</text>
      <rect x="380" y="64" width="144" height="72" rx="6" fill="#edf2ff" stroke="#3b5bdb" stroke-width="2"/>
      <rect x="506" y="64" width="16" height="72" fill="#868e96"/>
      <text x="442" y="105" text-anchor="middle" font-weight="700" font-size="13" fill="#3b5bdb">HỆ KHÍ</text>
      <!-- Arrows in/out -->
      <line x1="312" y1="84" x2="374" y2="84" stroke="#2f9e44" stroke-width="2.5" marker-end="url(#arRed)"/>
      <text x="342" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#2f9e44">Q &gt; 0 (nhận nhiệt)</text>
      <line x1="376" y1="118" x2="314" y2="118" stroke="#1971c2" stroke-width="2.5" marker-end="url(#arBlu)"/>
      <text x="342" y="135" text-anchor="middle" font-size="11" font-weight="700" fill="#1971c2">Q &lt; 0 (toả nhiệt)</text>
      <line x1="596" y1="84" x2="528" y2="84" stroke="#e03131" stroke-width="2.5" marker-end="url(#arRed)"/>
      <text x="566" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#e03131">A &gt; 0 (bị nén)</text>
      <line x1="524" y1="118" x2="594" y2="118" stroke="#f08c00" stroke-width="2.5" marker-end="url(#arRed)"/>
      <text x="566" y="135" text-anchor="middle" font-size="11" font-weight="700" fill="#f08c00">A &lt; 0 (dãn nở)</text>
      <text x="452" y="164" text-anchor="middle" font-size="11" fill="#667085">Nhận vào (+) · Tỏa / sinh ra (−)</text>
    </svg>
    <figcaption>Hình 1.3 – Thang đo nhiệt độ và quy ước dấu của Định luật I Nhiệt động lực học</figcaption>
  </figure>
</div>
<ul>
  <li><b>Nhiệt lượng không phải là thứ "chứa" trong vật</b> — vật chỉ có nội năng $U$; nhiệt lượng $Q$ là phần năng lượng nhiệt truyền từ vật nóng sang vật lạnh.</li>
  <li>Với chu trình khép kín: $\\Delta U = 0 \\Rightarrow Q = -A$. Với quá trình đoạn nhiệt (cách nhiệt): $Q = 0 \\Rightarrow \\Delta U = A$.</li>
</ul>
`
    },
    {
      id: 'n4',
      title: '4. Ba đại lượng đặc trưng nhiệt & Công thức tính nhiệt lượng',
      html: `
<table>
  <tr><th>Đại lượng</th><th>Công thức</th><th>Đơn vị SI</th><th>Ý nghĩa vật lí</th></tr>
  <tr><td><b>Nhiệt dung riêng</b> $c$</td><td>$Q = mc\\Delta T$</td><td>$\\text{J/(kg}\\cdot\\text{K)}$</td><td>Nhiệt lượng làm 1 kg chất tăng thêm 1 K (không chuyển thể)</td></tr>
  <tr><td><b>Nhiệt nóng chảy riêng</b> $\\lambda$</td><td>$Q = \\lambda m$</td><td>$\\text{J/kg}$</td><td>Nhiệt lượng làm 1 kg chất rắn nóng chảy hoàn toàn ở $t_{nc}$</td></tr>
  <tr><td><b>Nhiệt hoá hơi riêng</b> $L$</td><td>$Q = Lm$</td><td>$\\text{J/kg}$</td><td>Nhiệt lượng làm 1 kg chất lỏng hoá hơi hoàn toàn ở nhiệt độ sôi</td></tr>
</table>
<div class="formula">
  <b>Thí nghiệm đo bằng điện trở nhiệt (oát kế công suất $\\mathcal{P}$):</b><br>
  $c = \\dfrac{\\mathcal{P}\\,\\Delta t}{m\\,\\Delta T}$ &nbsp;|&nbsp; $\\lambda = \\dfrac{\\mathcal{P}\\,\\Delta t}{m}$ &nbsp;|&nbsp; $L = \\dfrac{\\mathcal{P}\\,\\Delta t}{\\Delta m}$ (với $\\Delta m$ là khối lượng nước bay hơi đọc trên cân điện tử khi mở nắp).
</div>
<div class="note"><b>Mẹo làm bài:</b> Khi có hao phí nhiệt (hiệu suất $H$), ta dùng $Q_{\\text{có ích}} = H \\cdot Q_{\\text{toàn phần}}$. Khi trao đổi nhiệt trong bình cách nhiệt: $Q_{\\text{thu}} = |Q_{\\text{toả}}|$.</div>
`
    }
  ]
},
{
  id: 'khi',
  title: 'Chương 2: Khí lí tưởng',
  sections: [
    {
      id: 'k1',
      title: '1. Mô hình khí lí tưởng & Chuyển động Brown',
      html: `
<ul>
  <li><b>Khí lí tưởng:</b> phân tử coi là chất điểm (kích thước rất nhỏ so với khoảng cách giữa chúng), chỉ tương tác khi va chạm đàn hồi, không bỏ qua khối lượng phân tử.</li>
  <li><b>Nguồn gốc áp suất khí:</b> do hàng tỉ phân tử chuyển động hỗn loạn va chạm liên tục vào thành bình.</li>
  <li><b>Chuyển động Brown:</b> hạt phấn hoa nhỏ lơ lửng trong chất lỏng/khí chuyển động zíc-zắc không ngừng do bị các phân tử xung quanh va chạm không cân bằng từ mọi phía.</li>
</ul>
<div class="formula">
  <b>Phương trình Clapeyron:</b> $pV = nRT = \\dfrac{m}{M}RT$ &nbsp; với $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$<br>
  <b>Liên hệ vi mô – vĩ mô:</b> $p = \\dfrac{1}{3}\\mu m\\overline{v^2} = \\dfrac{2}{3}\\mu\\overline{E_đ} = \\mu kT$ &nbsp;|&nbsp; $\\overline{E_đ} = \\dfrac{3}{2}kT$ &nbsp;|&nbsp; $v_{\\text{rms}} = \\sqrt{\\dfrac{3RT}{M}}$<br>
  Trong đó: $\\mu = \\dfrac{N}{V}$ (mật độ phân tử, $\\text{m}^{-3}$), $k = \\dfrac{R}{N_A} = 1{,}38\\cdot 10^{-23}\\text{ J/K}$, $N_A = 6{,}02\\cdot 10^{23}\\text{ mol}^{-1}$.
</div>
`
    },
    {
      id: 'k2',
      title: '2. Ba đẳng quá trình & Đọc đồ thị khí lí tưởng',
      html: `
<div class="fig-box">
  <figure>
    <svg viewBox="0 0 640 205" width="640" height="205" xmlns="http://www.w3.org/2000/svg">
      <!-- Boyle p-V -->
      <g transform="translate(10,10)">
        <rect x="0" y="0" width="196" height="185" rx="10" fill="#fcfdff" stroke="#e4e7ec"/>
        <text x="98" y="20" text-anchor="middle" font-weight="700" font-size="13" fill="#3b5bdb">Đẳng nhiệt (Boyle)</text>
        <line x1="34" y1="154" x2="180" y2="154" stroke="#1e2433" stroke-width="1.6"/>
        <line x1="34" y1="154" x2="34" y2="34" stroke="#1e2433" stroke-width="1.6"/>
        <text x="24" y="42" font-size="12" font-weight="700">p</text>
        <text x="174" y="168" font-size="12" font-weight="700">V</text>
        <text x="24" y="166" font-size="11">O</text>
        <path d="M52 48 Q66 116 164 136" fill="none" stroke="#3b5bdb" stroke-width="2.5"/>
        <path d="M74 44 Q96 96 172 114" fill="none" stroke="#e03131" stroke-width="2.5"/>
        <text x="148" y="148" font-size="11" fill="#3b5bdb" font-weight="700">T₁</text>
        <text x="150" y="106" font-size="11" fill="#e03131" font-weight="700">T₂ &gt; T₁</text>
        <text x="98" y="178" text-anchor="middle" font-size="11" fill="#667085">pV = const (Hypebol)</text>
      </g>
      <!-- Charles V-T -->
      <g transform="translate(222,10)">
        <rect x="0" y="0" width="196" height="185" rx="10" fill="#fcfdff" stroke="#e4e7ec"/>
        <text x="98" y="20" text-anchor="middle" font-weight="700" font-size="13" fill="#2f9e44">Đẳng áp (Charles)</text>
        <line x1="34" y1="154" x2="180" y2="154" stroke="#1e2433" stroke-width="1.6"/>
        <line x1="34" y1="154" x2="34" y2="34" stroke="#1e2433" stroke-width="1.6"/>
        <text x="22" y="42" font-size="12" font-weight="700">V</text>
        <text x="166" y="168" font-size="12" font-weight="700">T(K)</text>
        <text x="24" y="166" font-size="11">O</text>
        <line x1="34" y1="154" x2="70" y2="112" stroke="#2f9e44" stroke-width="2" stroke-dasharray="4,3"/>
        <line x1="70" y1="112" x2="144" y2="44" stroke="#2f9e44" stroke-width="2.5"/>
        <line x1="34" y1="154" x2="80" y2="130" stroke="#f08c00" stroke-width="2" stroke-dasharray="4,3"/>
        <line x1="80" y1="130" x2="170" y2="86" stroke="#f08c00" stroke-width="2.5"/>
        <text x="148" y="54" font-size="11" fill="#2f9e44" font-weight="700">p₁</text>
        <text x="140" y="114" font-size="11" fill="#f08c00" font-weight="700">p₂ &gt; p₁</text>
        <text x="98" y="178" text-anchor="middle" font-size="11" fill="#667085">V/T = const (qua gốc O)</text>
      </g>
      <!-- Isochoric p-T -->
      <g transform="translate(434,10)">
        <rect x="0" y="0" width="196" height="185" rx="10" fill="#fcfdff" stroke="#e4e7ec"/>
        <text x="98" y="20" text-anchor="middle" font-weight="700" font-size="13" fill="#7048e8">Đẳng tích</text>
        <line x1="34" y1="154" x2="180" y2="154" stroke="#1e2433" stroke-width="1.6"/>
        <line x1="34" y1="154" x2="34" y2="34" stroke="#1e2433" stroke-width="1.6"/>
        <text x="24" y="42" font-size="12" font-weight="700">p</text>
        <text x="166" y="168" font-size="12" font-weight="700">T(K)</text>
        <text x="24" y="166" font-size="11">O</text>
        <line x1="34" y1="154" x2="70" y2="112" stroke="#7048e8" stroke-width="2" stroke-dasharray="4,3"/>
        <line x1="70" y1="112" x2="144" y2="44" stroke="#7048e8" stroke-width="2.5"/>
        <line x1="34" y1="154" x2="80" y2="130" stroke="#c2255c" stroke-width="2" stroke-dasharray="4,3"/>
        <line x1="80" y1="130" x2="170" y2="86" stroke="#c2255c" stroke-width="2.5"/>
        <text x="148" y="54" font-size="11" fill="#7048e8" font-weight="700">V₁</text>
        <text x="138" y="114" font-size="11" fill="#c2255c" font-weight="700">V₂ &gt; V₁</text>
        <text x="98" y="178" text-anchor="middle" font-size="11" fill="#667085">p/T = const (qua gốc O)</text>
      </g>
    </svg>
    <figcaption>Hình 2.1 – Đồ thị 3 đẳng quá trình cơ bản (nhớ mẹo: đường nằm dưới có thông số không đổi lớn hơn!)</figcaption>
  </figure>
</div>
<div class="formula">
  <b>Phương trình trạng thái (lượng khí không đổi):</b> $\\dfrac{p_1 V_1}{T_1} = \\dfrac{p_2 V_2}{T_2}$<br>
  <b>Công khí thực hiện khi đẳng áp:</b> $A' = p\\Delta V = p(V_2 - V_1)$ &nbsp;(nếu dãn nở: hệ nhận công $A = -p\\Delta V < 0$; đẳng tích: $A = 0$).
</div>
<div class="note"><b>Bẫy hay gặp:</b> Động năng tịnh tiến trung bình $\\overline{E_đ} = \\frac{3}{2}kT$ <b>chỉ phụ thuộc nhiệt độ tuyệt đối $T$</b>, không phụ thuộc loại khí. Ở cùng nhiệt độ, $\\text{H}_2$ và $\\text{O}_2$ có cùng $\\overline{E_đ}$, nhưng $\\text{H}_2$ nhẹ hơn 16 lần nên tốc độ $v_{\\text{rms}}$ lớn gấp 4 lần!</div>
`
    }
  ]
},
{
  id: 'tu',
  title: 'Chương 3: Từ trường',
  sections: [
    {
      id: 't1',
      title: '1. Từ trường, Đường sức từ & Lực từ',
      html: `
<ul>
  <li><b>Từ trường</b> tồn tại xung quanh nam châm và dòng điện (điện tích chuyển động). <i>Điện tích đứng yên không tạo ra từ trường.</i></li>
  <li><b>Đường sức từ</b> là các đường cong khép kín, không cắt nhau; bên ngoài nam châm đi <b>ra cực Bắc (N), vào cực Nam (S)</b>.</li>
  <li><b>Lực từ lên đoạn dây có dòng điện:</b> phương vuông góc với cả dây dẫn và $\\vec B$, chiều theo <b>quy tắc bàn tay trái</b>.</li>
</ul>
<div class="formula">
  <b>Độ lớn lực từ:</b> $F = BIL\\sin\\alpha$ &nbsp;(đơn vị cảm ứng từ $B$: Tesla, $\\text{T}$; $1\\text{ T} = 1\\text{ N/(A}\\cdot\\text{m)}$)<br>
  Với $\\alpha$ là góc giữa chiều dòng điện $I$ và $\\vec B$. Khi dây $\\perp \\vec B$: $F_{\\max} = BIL$; khi dây $\\parallel \\vec B$: $F = 0$.
</div>
<div class="fig-box">
  <figure>
    <svg viewBox="0 0 640 195" width="640" height="195" xmlns="http://www.w3.org/2000/svg">
      <!-- Bar magnet -->
      <g transform="translate(16,12)">
        <rect x="0" y="0" width="290" height="172" rx="10" fill="#fcfdff" stroke="#e4e7ec"/>
        <text x="145" y="20" text-anchor="middle" font-weight="700" font-size="13">Đường sức từ nam châm (Ra Bắc – Vào Nam)</text>
        <rect x="85" y="76" width="60" height="32" fill="#e03131" rx="3"/>
        <rect x="145" y="76" width="60" height="32" fill="#1971c2" rx="3"/>
        <text x="115" y="97" text-anchor="middle" fill="#fff" font-weight="800" font-size="14">N</text>
        <text x="175" y="97" text-anchor="middle" fill="#fff" font-weight="800" font-size="14">S</text>
        <path d="M85 84 C30 22, 260 22, 205 84" fill="none" stroke="#495057" stroke-width="1.8" marker-mid="url(#arRed)"/>
        <path d="M85 92 C10 10, 280 10, 205 92" fill="none" stroke="#495057" stroke-width="1.4" stroke-dasharray="4,3"/>
        <path d="M85 100 C30 162, 260 162, 205 100" fill="none" stroke="#495057" stroke-width="1.8"/>
        <path d="M142 38 L152 38" stroke="#e03131" stroke-width="2" marker-end="url(#arRed)"/>
        <path d="M142 146 L152 146" stroke="#e03131" stroke-width="2" marker-end="url(#arRed)"/>
        <text x="145" y="164" text-anchor="middle" font-size="11" fill="#667085">Bên trong nam châm: đi từ S sang N (khép kín)</text>
      </g>
      <!-- Force on wire -->
      <g transform="translate(324,12)">
        <rect x="0" y="0" width="300" height="172" rx="10" fill="#fcfdff" stroke="#e4e7ec"/>
        <text x="150" y="20" text-anchor="middle" font-weight="700" font-size="13">Lực từ lên dây dẫn (Quy tắc bàn tay trái)</text>
        <!-- B field crosses (into page) -->
        <g stroke="#1971c2" stroke-width="1.6" fill="none">
          <circle cx="52" cy="56" r="8"/><path d="M48 52 L56 60 M56 52 L48 60"/>
          <circle cx="116" cy="56" r="8"/><path d="M112 52 L120 60 M120 52 L112 60"/>
          <circle cx="180" cy="56" r="8"/><path d="M176 52 L184 60 M184 52 L176 60"/>
          <circle cx="244" cy="56" r="8"/><path d="M240 52 L248 60 M248 52 L240 60"/>
          <circle cx="52" cy="136" r="8"/><path d="M48 132 L56 140 M56 132 L48 140"/>
          <circle cx="244" cy="136" r="8"/><path d="M240 132 L248 140 M248 132 L240 140"/>
        </g>
        <text x="262" y="60" font-size="12" font-weight="700" fill="#1971c2">B (⊗)</text>
        <!-- Wire with current I -->
        <line x1="40" y1="104" x2="260" y2="104" stroke="#f08c00" stroke-width="6" stroke-linecap="round"/>
        <line x1="175" y1="104" x2="215" y2="104" stroke="#fff" stroke-width="2.5" marker-end="url(#arRed)"/>
        <text x="234" y="122" font-size="13" font-weight="800" fill="#d9480f">I →</text>
        <!-- Force F upward -->
        <line x1="150" y1="100" x2="150" y2="38" stroke="#e03131" stroke-width="3.2" marker-end="url(#arRed)"/>
        <text x="160" y="52" font-size="13" font-weight="800" fill="#e03131">F (Lực từ)</text>
        <text x="150" y="164" text-anchor="middle" font-size="11" fill="#667085">⊗ B đi vào lòng bàn tay, I sang phải ⇒ F hướng lên</text>
      </g>
    </svg>
    <figcaption>Hình 3.1 – Đường sức từ nam châm thẳng và quy tắc bàn tay trái xác định chiều lực từ</figcaption>
  </figure>
</div>
<div class="note"><b>Hạt mang điện trong từ trường:</b> Lực từ tác dụng lên điện tích chuyển động luôn vuông góc với vận tốc $\\vec v$ nên <b>không sinh công</b> (động năng không đổi, chỉ đổi hướng vận tốc → chuyển động tròn đều nếu $\\vec v \\perp \\vec B$).</div>
`
    },
    {
      id: 't2',
      title: '2. Từ thông & Hiện tượng cảm ứng điện từ',
      html: `
<div class="formula">
  <b>Từ thông qua khung $N$ vòng:</b> $\\Phi = NBS\\cos\\alpha$ &nbsp;(đơn vị: Weber, $\\text{Wb}$; $\\alpha = (\\vec n, \\vec B)$)<br>
  <b>Định luật Faraday:</b> $e_c = -\\dfrac{\\Delta\\Phi}{\\Delta t}$ &nbsp;|&nbsp; $|e_c| = N\\left|\\dfrac{\\Delta(BS\\cos\\alpha)}{\\Delta t}\\right|$<br>
  <b>Thanh dẫn dài $l$ chuyển động vuông góc đường sức:</b> $|e_c| = Blv\\sin\\theta$
</div>
<div class="fig-box">
  <figure>
    <svg viewBox="0 0 640 180" width="640" height="180" xmlns="http://www.w3.org/2000/svg">
      <!-- Lenz law -->
      <rect x="14" y="10" width="300" height="160" rx="10" fill="#fcfdff" stroke="#e4e7ec"/>
      <text x="164" y="29" text-anchor="middle" font-weight="700" font-size="13">Định luật Lenz (chống lại biến thiên Φ)</text>
      <rect x="34" y="76" width="46" height="28" fill="#1971c2"/>
      <rect x="80" y="76" width="46" height="28" fill="#e03131"/>
      <text x="57" y="95" text-anchor="middle" fill="#fff" font-weight="700" font-size="13">S</text>
      <text x="103" y="95" text-anchor="middle" fill="#fff" font-weight="700" font-size="13">N</text>
      <line x1="130" y1="90" x2="176" y2="90" stroke="#e03131" stroke-width="2.5" marker-end="url(#arRed)"/>
      <text x="153" y="81" text-anchor="middle" font-size="11" font-weight="700" fill="#e03131">v (lại gần)</text>
      <ellipse cx="204" cy="90" rx="14" ry="38" fill="none" stroke="#3b5bdb" stroke-width="3"/>
      <ellipse cx="222" cy="90" rx="14" ry="38" fill="none" stroke="#3b5bdb" stroke-width="3"/>
      <ellipse cx="240" cy="90" rx="14" ry="38" fill="none" stroke="#3b5bdb" stroke-width="3"/>
      <ellipse cx="258" cy="90" rx="14" ry="38" fill="none" stroke="#3b5bdb" stroke-width="3"/>
      <line x1="252" y1="90" x2="196" y2="90" stroke="#2f9e44" stroke-width="2.5" marker-end="url(#arBlu)"/>
      <text x="230" y="142" text-anchor="middle" font-size="11" fill="#2f9e44" font-weight="700">B cảm ứng ngược B₀ (mặt trái là N)</text>
      <text x="164" y="160" text-anchor="middle" font-size="11" fill="#667085">Φ tăng ⇒ B cảm ứng ngược chiều B ngoài</text>

      <!-- Moving rod -->
      <rect x="330" y="10" width="296" height="160" rx="10" fill="#fcfdff" stroke="#e4e7ec"/>
      <text x="478" y="29" text-anchor="middle" font-weight="700" font-size="13">Thanh kim loại trượt trên ray: e = B·l·v</text>
      <polyline points="590,58 370,58 370,132 590,132" fill="none" stroke="#495057" stroke-width="3"/>
      <rect x="358" y="82" width="24" height="26" fill="#fff" stroke="#495057" stroke-width="2"/>
      <text x="370" y="99" text-anchor="middle" font-size="12" font-weight="700">R</text>
      <line x1="484" y1="50" x2="484" y2="140" stroke="#f08c00" stroke-width="6" stroke-linecap="round"/>
      <line x1="494" y1="95" x2="546" y2="95" stroke="#e03131" stroke-width="2.5" marker-end="url(#arRed)"/>
      <text x="524" y="86" font-size="12" font-weight="700" fill="#e03131">v</text>
      <text x="472" y="99" text-anchor="end" font-size="12" font-weight="700" fill="#d9480f">l</text>
      <g stroke="#1971c2" stroke-width="1.5" fill="none">
        <circle cx="424" cy="95" r="7"/><circle cx="424" cy="95" r="2" fill="#1971c2"/>
        <circle cx="562" cy="95" r="7"/><circle cx="562" cy="95" r="2" fill="#1971c2"/>
      </g>
      <text x="562" y="118" text-anchor="middle" font-size="11" fill="#1971c2" font-weight="700">B (⊙)</text>
      <text x="478" y="158" text-anchor="middle" font-size="11" fill="#667085">I = e/R = Blv/R · Công suất toả nhiệt P = I²R</text>
    </svg>
    <figcaption>Hình 3.2 – Định luật Lenz và suất điện động cảm ứng trong thanh chuyển động</figcaption>
  </figure>
</div>
`
    },
    {
      id: 't3',
      title: '3. Dòng điện xoay chiều, Máy biến áp & Sóng điện từ',
      html: `
<div class="formula">
  <b>Biểu thức điều hoà:</b> $u = U_0\\cos(\\omega t + \\varphi_u)$, $i = I_0\\cos(\\omega t + \\varphi_i)$ &nbsp;với $\\omega = 2\\pi f = \\dfrac{2\\pi}{T}$<br>
  <b>Giá trị hiệu dụng:</b> $I = \\dfrac{I_0}{\\sqrt{2}}$, $U = \\dfrac{U_0}{\\sqrt{2}}$ &nbsp;|&nbsp; <b>Công suất trên điện trở $R$:</b> $P = I^2 R = \\dfrac{U^2}{R}$<br>
  <b>Máy phát điện (khung $N$ vòng quay tốc độ góc $\\omega$):</b> $E_0 = NBS\\omega$, $E = \\dfrac{E_0}{\\sqrt{2}}$<br>
  <b>Máy biến áp lí tưởng:</b> $\\dfrac{U_1}{U_2} = \\dfrac{N_1}{N_2} = \\dfrac{I_2}{I_1}$ &nbsp;(chỉ hoạt động với dòng xoay chiều, <b>không đổi tần số $f$</b>)
</div>
<div class="fig-box">
  <figure>
    <svg viewBox="0 0 640 190" width="640" height="190" xmlns="http://www.w3.org/2000/svg">
      <!-- AC sine wave -->
      <rect x="12" y="10" width="302" height="170" rx="10" fill="#fcfdff" stroke="#e4e7ec"/>
      <text x="163" y="29" text-anchor="middle" font-weight="700" font-size="13">Đồ thị điện áp xoay chiều u(t)</text>
      <line x1="34" y1="104" x2="296" y2="104" stroke="#495057" stroke-width="1.5"/>
      <line x1="42" y1="42" x2="42" y2="164" stroke="#495057" stroke-width="1.5"/>
      <path d="M42 104 Q72 34 102 104 T162 104 T222 104 T282 104" fill="none" stroke="#3b5bdb" stroke-width="2.6"/>
      <line x1="42" y1="69" x2="290" y2="69" stroke="#e03131" stroke-width="1.4" stroke-dasharray="4,3"/>
      <text x="37" y="72" text-anchor="end" font-size="10" fill="#e03131" font-weight="700">U₀</text>
      <line x1="42" y1="79" x2="290" y2="79" stroke="#2f9e44" stroke-width="1.3" stroke-dasharray="2,2"/>
      <text x="292" y="83" text-anchor="end" font-size="10" fill="#2f9e44" font-weight="700">U = U₀/√2</text>
      <line x1="42" y1="154" x2="162" y2="154" stroke="#f08c00" stroke-width="1.8"/>
      <text x="102" y="149" text-anchor="middle" font-size="11" fill="#f08c00" font-weight="700">1 chu kì T = 1/f</text>

      <!-- EM wave -->
      <rect x="328" y="10" width="300" height="170" rx="10" fill="#fcfdff" stroke="#e4e7ec"/>
      <text x="478" y="29" text-anchor="middle" font-weight="700" font-size="13">Sóng điện từ: E ⊥ B ⊥ v (cùng pha)</text>
      <line x1="350" y1="104" x2="608" y2="104" stroke="#1e2433" stroke-width="1.6" marker-end="url(#arRed)"/>
      <text x="614" y="108" font-size="12" font-weight="700">v</text>
      <!-- E wave vertical -->
      <path d="M360 104 Q395 40 430 104 T500 104 T570 104" fill="none" stroke="#e03131" stroke-width="2.5"/>
      <line x1="395" y1="104" x2="395" y2="72" stroke="#e03131" stroke-width="1.6"/>
      <line x1="465" y1="104" x2="465" y2="136" stroke="#e03131" stroke-width="1.6"/>
      <text x="395" y="54" text-anchor="middle" font-size="12" font-weight="800" fill="#e03131">E</text>
      <!-- B wave slanted -->
      <path d="M360 104 Q410 132 430 104 T500 104 T570 104" fill="none" stroke="#1971c2" stroke-width="2.2" stroke-dasharray="5,3"/>
      <text x="415" y="138" font-size="12" font-weight="800" fill="#1971c2">B</text>
      <text x="478" y="166" text-anchor="middle" font-size="11" fill="#667085">Sóng ngang · truyền được trong chân không (c = 3·10⁸ m/s)</text>
    </svg>
    <figcaption>Hình 3.3 – Đồ thị dòng điện xoay chiều và cấu trúc sóng điện từ</figcaption>
  </figure>
</div>
`
    }
  ]
},
{
  id: 'hatnhan',
  title: 'Chương 4: Vật lí hạt nhân',
  sections: [
    {
      id: 'h1',
      title: '1. Cấu trúc hạt nhân & Thí nghiệm Rutherford',
      html: `
<ul>
  <li><b>Thí nghiệm bắn hạt $\\alpha$ vào lá vàng mỏng (Rutherford):</b> phần lớn hạt $\\alpha$ đi thẳng (nguyên tử chủ yếu là khoảng trống), một số ít lệch góc lớn hoặc bật ngược lại → bác bỏ mô hình Thomson, chứng minh nguyên tử có <b>hạt nhân rất nhỏ ở tâm, mang điện tích dương</b> và tập trung hầu hết khối lượng.</li>
  <li><b>Kí hiệu hạt nhân:</b> $\\,{}^A_Z X$, gồm $Z$ proton và $N = A - Z$ neutron (tổng $A$ nucleon). Bán kính gần đúng: $R \\approx 1{,}2\\cdot 10^{-15} A^{1/3}\\text{ (m)}$.</li>
  <li><b>Đồng vị:</b> các hạt nhân có cùng số proton $Z$, khác số neutron $N$ (khác số khối $A$).</li>
</ul>
<div class="fig-box">
  <figure>
    <svg viewBox="0 0 640 190" width="640" height="190" xmlns="http://www.w3.org/2000/svg">
      <!-- Rutherford -->
      <rect x="12" y="10" width="292" height="170" rx="10" fill="#fcfdff" stroke="#e4e7ec"/>
      <text x="158" y="28" text-anchor="middle" font-weight="700" font-size="13">Thí nghiệm tán xạ α (Rutherford)</text>
      <circle cx="176" cy="98" r="14" fill="#e03131"/>
      <text x="176" y="103" text-anchor="middle" fill="#fff" font-weight="800" font-size="13">+</text>
      <circle cx="176" cy="98" r="62" fill="none" stroke="#adb5bd" stroke-dasharray="4,4"/>
      <g fill="none" stroke="#3b5bdb" stroke-width="2" marker-end="url(#arRed)">
        <path d="M28 50 L282 50"/>
        <path d="M28 74 Q146 74 268 42"/>
        <path d="M28 96 Q146 96 140 112 L52 140"/>
        <path d="M28 124 Q146 124 268 156"/>
        <path d="M28 148 L282 148"/>
      </g>
      <text x="58" y="45" font-size="11" fill="#3b5bdb" font-weight="700">Chùm hạt α (+)</text>
      <text x="158" y="172" text-anchor="middle" font-size="11" fill="#667085">Đa số đi thẳng · Số ít bị hạt nhân (+) đẩy lệch mạnh</text>

      <!-- Binding energy per nucleon -->
      <rect x="320" y="10" width="308" height="170" rx="10" fill="#fcfdff" stroke="#e4e7ec"/>
      <text x="474" y="28" text-anchor="middle" font-weight="700" font-size="13">Năng lượng liên kết riêng Eₗₖᵣ theo số khối A</text>
      <line x1="354" y1="150" x2="612" y2="150" stroke="#1e2433" stroke-width="1.6"/>
      <line x1="354" y1="150" x2="354" y2="40" stroke="#1e2433" stroke-width="1.6"/>
      <text x="348" y="48" text-anchor="end" font-size="10" font-weight="700">Eₗₖᵣ</text>
      <text x="614" y="154" font-size="11" font-weight="700">A</text>
      <!-- Stable peak zone -->
      <rect x="418" y="46" width="54" height="104" fill="#ebfbee" opacity=".8"/>
      <path d="M360 136 Q382 64 432 54 Q480 54 600 76" fill="none" stroke="#3b5bdb" stroke-width="2.8"/>
      <circle cx="436" cy="54" r="4" fill="#2f9e44"/>
      <text x="444" y="48" font-size="10" font-weight="700" fill="#2f9e44">Fe-56 (bền nhất ~8,8 MeV)</text>
      <text x="386" y="128" text-anchor="middle" font-size="10" fill="#e03131" font-weight="700">Nhiệt hạch →</text>
      <text x="546" y="106" text-anchor="middle" font-size="10" fill="#f08c00" font-weight="700">← Phân hạch</text>
      <text x="445" y="164" text-anchor="middle" font-size="10" fill="#2f9e44">50 ≤ A ≤ 70</text>
    </svg>
    <figcaption>Hình 4.1 – Thí nghiệm Rutherford và đồ thị năng lượng liên kết riêng theo số khối A</figcaption>
  </figure>
</div>
`
    },
    {
      id: 'h2',
      title: '2. Năng lượng liên kết & Phản ứng hạt nhân',
      html: `
<div class="formula">
  <b>Độ hụt khối:</b> $\\Delta m = Z m_p + (A - Z)m_n - m_X$<br>
  <b>Năng lượng liên kết:</b> $E_{lk} = \\Delta m\\,c^2$ &nbsp;(đổi nhanh: $1\\text{ u}\\cdot c^2 \\approx 931{,}5\\text{ MeV}$)<br>
  <b>Năng lượng liên kết riêng:</b> $E_{lkr} = \\dfrac{E_{lk}}{A}$ &nbsp;→ <b>càng lớn, hạt nhân càng bền vững!</b><br>
  <b>Năng lượng phản ứng hạt nhân:</b> $\\Delta E = (m_{\\text{trước}} - m_{\\text{sau}})c^2 = E_{lk\\text{ sau}} - E_{lk\\text{ trước}}$ ($\\Delta E > 0$: toả năng lượng)
</div>
<ul>
  <li><b>Định luật bảo toàn trong phản ứng hạt nhân:</b> bảo toàn số nucleon ($A$), điện tích ($Z$), năng lượng toàn phần và động lượng. <i>Không bảo toàn khối lượng nghỉ và số proton/neutron riêng rẽ!</i></li>
  <li><b>Phân hạch:</b> hạt nhân rất nặng ($^{235}\\text{U}, ^{239}\\text{Pu}$) hấp thụ neutron chậm tách thành hai hạt nhân trung bình + 2–3 neutron mới (phản ứng dây chuyền) + toả năng lượng.</li>
  <li><b>Nhiệt hạch:</b> hai hạt nhân rất nhẹ ($^2\\text{H}, ^3\\text{H}$) tổng hợp thành hạt nhân nặng hơn ($^4\\text{He}$) ở nhiệt độ cực cao → toả năng lượng rất lớn trên mỗi đơn vị khối lượng (nguồn năng lượng Mặt Trời).</li>
</ul>
`
    },
    {
      id: 'h3',
      title: '3. Hiện tượng phóng xạ & Định luật phóng xạ',
      html: `
<div class="formula">
  <b>Số hạt &amp; khối lượng còn lại:</b> $N = N_0\\cdot 2^{-t/T} = N_0 e^{-\\lambda t}$ &nbsp;|&nbsp; $m = m_0\\cdot 2^{-t/T}$<br>
  <b>Số hạt đã phân rã:</b> $\\Delta N = N_0(1 - 2^{-t/T})$ &nbsp;|&nbsp; <b>Hằng số phóng xạ:</b> $\\lambda = \\dfrac{\\ln 2}{T}$<br>
  <b>Độ phóng xạ:</b> $H = \\lambda N = H_0\\cdot 2^{-t/T}$ &nbsp;(đơn vị: Becquerel, $1\\text{ Bq} = 1\\text{ phân rã/s}$; $1\\text{ Ci} = 3{,}7\\cdot 10^{10}\\text{ Bq}$)
</div>
<div class="fig-box">
  <figure>
    <svg viewBox="0 0 640 195" width="640" height="195" xmlns="http://www.w3.org/2000/svg">
      <!-- Penetration -->
      <rect x="12" y="10" width="308" height="175" rx="10" fill="#fcfdff" stroke="#e4e7ec"/>
      <text x="166" y="28" text-anchor="middle" font-weight="700" font-size="13">Khả năng đâm xuyên tia α, β, γ</text>
      <!-- Shields -->
      <rect x="124" y="44" width="12" height="114" fill="#ffe8cc" stroke="#f08c00"/>
      <text x="130" y="172" text-anchor="middle" font-size="10">Giấy</text>
      <rect x="192" y="44" width="16" height="114" fill="#dee2e6" stroke="#495057"/>
      <text x="200" y="172" text-anchor="middle" font-size="10">Nhôm</text>
      <rect x="266" y="44" width="26" height="114" fill="#868e96" stroke="#212529"/>
      <text x="279" y="172" text-anchor="middle" font-size="10">Chì dày</text>
      <!-- Rays -->
      <line x1="34" y1="68" x2="122" y2="68" stroke="#e03131" stroke-width="3" marker-end="url(#arRed)"/>
      <text x="34" y="61" font-size="12" font-weight="700" fill="#e03131">α (⁴₂He)</text>
      <line x1="34" y1="104" x2="194" y2="104" stroke="#3b5bdb" stroke-width="2.5" marker-end="url(#arBlu)"/>
      <text x="34" y="97" font-size="12" font-weight="700" fill="#3b5bdb">β (e⁻ / e⁺)</text>
      <path d="M34 140 q6 -7 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0" fill="none" stroke="#2f9e44" stroke-width="2"/>
      <text x="34" y="131" font-size="12" font-weight="700" fill="#2f9e44">γ (sóng điện từ)</text>

      <!-- Decay curve -->
      <rect x="334" y="10" width="294" height="175" rx="10" fill="#fcfdff" stroke="#e4e7ec"/>
      <text x="481" y="28" text-anchor="middle" font-weight="700" font-size="13">Đường cong phân rã N(t) = N₀·2⁻ᵗ/ᵀ</text>
      <line x1="370" y1="154" x2="612" y2="154" stroke="#1e2433" stroke-width="1.6"/>
      <line x1="370" y1="154" x2="370" y2="40" stroke="#1e2433" stroke-width="1.6"/>
      <path d="M370 50 Q416 102 440 102 Q486 128 510 128 Q556 141 580 141 L606 147" fill="none" stroke="#3b5bdb" stroke-width="2.8"/>
      <g stroke="#adb5bd" stroke-dasharray="3,3">
        <line x1="370" y1="102" x2="440" y2="102"/><line x1="440" y1="102" x2="440" y2="154"/>
        <line x1="370" y1="128" x2="510" y2="128"/><line x1="510" y1="128" x2="510" y2="154"/>
        <line x1="370" y1="141" x2="580" y2="141"/><line x1="580" y1="141" x2="580" y2="154"/>
      </g>
      <g fill="#e03131">
        <circle cx="370" cy="50" r="3.5"/><circle cx="440" cy="102" r="3.5"/><circle cx="510" cy="128" r="3.5"/><circle cx="580" cy="141" r="3.5"/>
      </g>
      <text x="364" y="54" text-anchor="end" font-size="10" font-weight="700">N₀</text>
      <text x="364" y="105" text-anchor="end" font-size="10">N₀/2</text>
      <text x="364" y="131" text-anchor="end" font-size="10">N₀/4</text>
      <text x="364" y="144" text-anchor="end" font-size="10">N₀/8</text>
      <text x="440" y="168" text-anchor="middle" font-size="11" font-weight="700">T</text>
      <text x="510" y="168" text-anchor="middle" font-size="11" font-weight="700">2T</text>
      <text x="580" y="168" text-anchor="middle" font-size="11" font-weight="700">3T</text>
    </svg>
    <figcaption>Hình 4.2 – Khả năng đâm xuyên của các tia phóng xạ và quy luật giảm theo chu kì bán rã T</figcaption>
  </figure>
</div>
<table>
  <tr><th>Tia</th><th>Bản chất</th><th>Trong điện/từ trường</th><th>Ion hoá</th><th>Đâm xuyên</th></tr>
  <tr><td><b>$\\alpha$</b></td><td>Hạt nhân $\\,{}^4_2\\text{He}$ (điện tích $+2e$)</td><td>Lệch về bản âm (ít hơn $\\beta$)</td><td>Rất mạnh</td><td>Yếu (tờ giấy chặn được)</td></tr>
  <tr><td><b>$\\beta^-/\\beta^+$</b></td><td>Electron $e^-$ / Positron $e^+$</td><td>Lệch mạnh (bản dương / bản âm)</td><td>Trung bình</td><td>Khá (nhôm vài mm)</td></tr>
  <tr><td><b>$\\gamma$</b></td><td>Sóng điện từ bước sóng rất ngắn</td><td><b>Không bị lệch</b></td><td>Yếu</td><td>Rất mạnh (chì/bê tông dày)</td></tr>
</table>
<div class="note"><b>Đặc tính quan trọng:</b> Phóng xạ là quá trình tự phát, ngẫu nhiên, <b>không phụ thuộc</b> nhiệt độ, áp suất hay số lần mở hộp chì. Ba nguyên tắc an toàn phóng xạ: <b>giảm thời gian</b> tiếp xúc, <b>tăng khoảng cách</b>, <b>che chắn</b> thích hợp.</div>
`
    }
  ]
}
];
