---
permalink: /
title: ""
author_profile: true
redirect_from: 
  - /home/
---

<!-- ## About -->

Hi! This is Sunny He (贺之阳), I am a graduate student at MIT advised by Professor [Peter Shor](https://math.mit.edu/~shor/) and [Anand Natarajan](https://www.mit.edu/~anandn/). My research is in quantum computation, with a focus in quantum error correction. I believe quantum computational power is a fundamental new resource bestowed to us by nature, and quantum error correction is the procedure that refines this raw resource for use in applications. I hope my work contributes to the constructions and later improvements of fault-tolerant, powerful quantum computers in not-too-many decades.

Prior to grad school I was an undergrad at CMU. I worked in graph algorithms with Professor [Anupam Gupta](https://cs.nyu.edu/~anupamg/) and [Jason Li](https://q3r.github.io/), and combinatorics with Professor [Boris Bukh](https://www.borisbukh.org/) and [Michael Tait](https://sites.google.com/view/michaeltait).
Here is my [CV](/files/ZhiyangHe_CV.pdf) (updated Dec 15, 2026). 

In light of the developments in AI mathematics, similar to many others, I have been reflecting on the human roles and objectives in the coming world. I collected some of those thoughts into two essays: [Mathematics and Science, Post AI](files/Essays/Mathematics and Science, Post AI.pdf) and [The Human Objective](files/Essays/The-Human-Objective.pdf). Any thoughts and comments would be greatly appreciated, please email me. Happy to discuss. 

## Research Highlights

- If you are looking for resources to learn about code surgery, I have some slides:  
1. [Fault-tolerant Computation with QLDPC Code Surgery](files/Talks/FTQC_with_Surgery.pdf) (high-level)     
1. [A Tutorial on Surgery and Surgery-based Architectures](/files/Talks/Surgery_Tutorial_Benasque2026.pdf) (technical)  

- If you want to learn about QLDPC codes and the modern quantum architectures based on them, I have some overview slides:  
[Building a Quantum Computer with QLDPC Codes](/files/Talks/Building_a_Quantum_Computer_with_QLDPC_codes.pdf). [[Recording]](https://simons.berkeley.edu/talks/sunny-zhiyang-he-mit-2026-07-23)

- **Extractor architectures**: A blueprint for large-scale fault-tolerant QLDPC computers. This work received the Charles W. and Jennifer C. Johnson Prize from MIT Math in 2026, awarded to one paper in applied math each year. <!-- It was published in [Nature Physics](). --> [[Slides]](files/Talks/Extractors.pdf), [[Talk at QEC]](https://yale.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=06110e48-4bec-49c6-b499-b33000fe5424&start=3600.066)  
[Extractors: QLDPC Architecture for Efficient Pauli-Based Computation](https://arxiv.org/abs/2503.10390)  

  <img src="/images/Extractor_Architecture.png" alt="Extractor Architecture" width="400">  

- Magic state distillation works! Our paper was published in [Nature](https://www.nature.com/articles/s41586-025-09367-3).  
[Experimental Demonstration of Logical Magic State Distillation](https://arxiv.org/abs/2412.15165)  

  <img src="/images/MSD_main.png" alt="Logical magic state distillation with color code" width="600">

<details markdown="1">
  <summary>More Highlights</summary>

  <!-- <div markdown="1"> -->
  - Google is thinking about QLDPC codes and extractors.  
  [Low-Overhead Quantum Error Correction with Boundary-Connected Planar Modules](https://arxiv.org/abs/2610.03682)
  - Rate 1/2 code, now equipped with fast, parallel, low-space-overhead and symmetrically-addressable surgery gadgets.  
  [Efficient Logic with Ultra-High-Rate Quantum Codes](https://arxiv.org/abs/2610.06749)
  - Extractors: smaller than the code, enable full logical processing, same error rate as memory, compatible with fixed connectivity.   
  <!-- We made lots of promises about extractors in the past year, this paper fulfills them quite well.   -->
  [Full Extractors for Logical Processing in Hypergraph Product Codes](https://arxiv.org/abs/2606.03507) 
  - Fault-tolerance is, at its core, a combinatorial study. [[Slides]](files/Talks/Composable_FT_slides.pdf), [[Talk]](https://www.youtube.com/watch?v=ZvPMA6UOwmA)  
  [Composable Quantum Fault-Tolerance](https://arxiv.org/abs/2508.08246)
  - Quantum code surgery: fast, addressable, parallel, (almost) constant space overhead, all at once on your favorite hypergraph product codes.  
  [Constant-Time Surgery on 2D Hypergraph Product Codes with Near-Constant Space Overhead](https://arxiv.org/abs/2603.02157)
  - Good old code surgery, now more parsimonious than ever.  
  [Parsimonious Quantum Low-Density Parity-Check Code Surgery](https://arxiv.org/abs/2603.05082)
  - Quantum code surgery, but get them for constant time a piece if you run many of them.  
  [Fast and fault-tolerant logical measurements: Auxiliary hypergraphs and transversal surgery](https://arxiv.org/abs/2510.14895) 
  - Have you heard of high-density parity-check codes before? Anyways, layer codes with random HDPC input codes have provable and numerical partial self-correction properties.  
  [Layer codes as partially self-correcting quantum memories](https://arxiv.org/abs/2510.06659)
  - Asymptotically good codes, where you can address any three logical qubits with a transversal CCZ gate.  
  [Quantum Codes with Addressable and Transversal Non-Clifford Gates](https://arxiv.org/abs/2502.01864)
  - Quantum LDPC code surgery can perform parallel logical Pauli measurements.  
  [Parallel Logical Measurements via Quantum Code Surgery](https://arxiv.org/abs/2503.05003)
  - ML decoders can be faster and more accurate than BPOSD for QLDPC codes.  
  [Machine Learning Decoding of Circuit-Level Noise for Bivariate Bicycle Codes](https://arxiv.org/abs/2504.13043)
  - Check it out: permutation gates in $$C_3$$ whose inverses are not in $$C_k$$.  
  [Characterization of permutation gates in the third level of the Clifford hierarchy](https://arxiv.org/abs/2510.04993)
  <!-- </div> -->
</details>
  
## Updates {#updates}
- I gave a [guest lecture on surgery](files/Talks/Modern_Surgery_Techniques.pdf) at [Harry Zhou's QEC course](https://zphy.github.io/teaching.html) at MIT.
- I co-organized a workshop at FOCS 2026 (in NYC) on [TCS Problems in Quantum Architecture & Compilation](https://sidjain.me/workshop/), with Robert Huang, Siddhartha Jain, Robin Kothari, and Esha Swaroop. Thanks to our great speakers: Harry Zhou, Qian Xu, and Ted Yoder!
<!-- - I will be joining the [Fault-Tolerant Logical Processing Workshop](https://sites.google.com/view/2026-yitp-logical-processing/home) at YITP in October, 2026. -->
- I gave [a tutorial on surgery and surgery-based architectures](/files/Talks/Surgery_Tutorial_Benasque2026.pdf) at [FTQT 2026](https://benasque.org/2026ftqt/) in Benasque and at MIT. Here are the [slides](/files/Talks/Surgery_Tutorial_Benasque2026.pdf). Benasque is beautiful as always, and the workshop is amazingly organized. Also, we saw the [total solar eclipse in Spain](/travel#Solar-Eclipse). 
- I gave a talk on [Building a Quantum Computer with QLDPC Codes](/files/Talks/Building_a_Quantum_Computer_with_QLDPC_codes.pdf) at the [2026 Summer Cluster Workshop](https://simons.berkeley.edu/workshops/quantum-summer-cluster-final-workshop/schedule#simons-tabs) hosted by Simons Institute. Here is the [recording](https://simons.berkeley.edu/talks/sunny-zhiyang-he-mit-2026-07-23). 
- I attended QEC 2026 in Santa Barbara, the sunshine and beaches were counter-productive. Katie presented our works on constant-time surgery, here are the [slides](/files/Talks/constant-time-surgery.pdf). 

<details markdown="1">
  <summary>Past Updates</summary>

  <div markdown="1">
  - I presented our work on [Composable Fault-Tolerance](https://arxiv.org/abs/2508.08246) ([Slides](files/Talks/Composable_FT_slides.pdf)) at Foxconn Research, the recording is on [YouTube](https://www.youtube.com/watch?v=ZvPMA6UOwmA).
  - I started a blog! The first post is on a fun AI-derived observation: [Round-robin-CCZ is all you need](/blog/round-robin-ccz/).
  - I presented our work on [Extractors: QLDPC Architecture for Efficient Pauli-Based Computation](https://arxiv.org/abs/2503.10390) ([Slides](files/Talks/Extractors.pdf)) at Yale's YQI and QEC 2025. Here are a few [photos](/travel#Yale) taken at Yale, whose [rare book library](https://beinecke.library.yale.edu/) holds a signed copy of Newton's *Principia*. <!-- *Philosophiæ Naturalis Principia Mathematica*.  -->
  - I presented our work on [Extractors: Scalable Quantum Computers of the Future](files/Posters/QMIT_Poster.pdf) at the [MIT Quantum Initiative Launch Event](https://web.cvent.com/event/3947809f-be65-4020-8457-4276a031fc85/summary), and at [QIP 2026](https://qip2026.lu.lv/) in Riga, Latvia. Here are some [photos](/travel#Latvia) of snow-covered Latvia.
  - I gave a talk on [Challenges in Scalable Quantum Error Correction](files/Talks/Challenges_in_Scalable_QEC.pdf) at the Mathematics of Computation and Algorithms Workshop hosted by IBM Cambridge.
  - I presented our work on [Extractors](https://arxiv.org/abs/2503.10390) at the [Scalable QEC Workshop](https://error-correction-lab.github.io/QECWorkshop2025/), part of IEEE Quantum Week hosted in Albuquerque. We visited their [Watermelon Mountains](/travel#ABQ).
  - I presented our work on [Extractors](https://arxiv.org/abs/2503.10390) at the [Quantum Algorithms, Complexity, and Fault Tolerance Reunion](https://simons.berkeley.edu/workshops/quantum-algorithms-complexity-fault-tolerance-reunion) hosted by Simons Institute. Here is the [recording](https://www.youtube.com/watch?v=L6cDAbaW2Zs) on YouTube.
  - I presented our work on [Quantum Codes with Addressable and Transversal Non-Clifford Gates](https://arxiv.org/abs/2502.01864) ([Slides](/files/Talks/AddressableCCZ.pdf)) at [Inria's QASAR Seminar](https://team.inria.fr/qasar/).
  <!-- - I gave an invited talk on [Extractors](https://arxiv.org/abs/2503.10390) at the [DIMACS Workshop on Quantum Software Systems and Theory](http://dimacs.rutgers.edu/events/details?eID=3248), hosted at Rutgers University.  -->
  - I gave a guest lecture at UCLA titled [An Introduction to Quantum LDPC Codes](files/Talks/QLDPC_UCLA.pdf), hosted by Professor [Jens Palsberg](https://web.cs.ucla.edu/~palsberg/). 
  - I attended QEC 2023 in Sydney, Australia. Did you know that visitors can pet [koalas and (small) kangaroos](/travel#Sydney) at the [Featherdale Wildlife Park](https://www.featherdale.com.au/)?
  - I presented our work on [Single-shot decoding of good quantum LDPC codes](https://arxiv.org/abs/2306.12470) at TQC 2024 hosted in Okinawa, Japan. Here are some [photos](/travel#Japan) of Japan.
  <!-- - I gave a talk on Building a Quantum Computer Beyond Surface Codes at MIT in Apr 2025.   -->
  - I presented our work on [Improved QLDPC Surgery: Logical Measurements and Bridging Codes](https://arxiv.org/abs/2407.18393) at the [Fault-Tolerant Quantum Technologies Workshop](https://www.benasque.org/2024ftqt/) at Benasque, Spain. Here are a few [photos](/travel#Benasque) of the mountain town of Benasque.
  - In Fall 2024, I helped organize a reading group on Quantum Fault-Tolerance with Rachel Zhang, Adam Wills and Vinod Vaikuntanathan.
  <!-- - In Summer 2023 and 2025, I attended the [Quantum Summer Cluster Workshop](https://simons.berkeley.edu/workshops/quantum-summer-cluster-workshop) at Simons Institute. -->
  - I presented our work on [Quantum Locally Testable Code with Constant Soundness](https://arxiv.org/abs/2209.11405) at QIP 2023 in Gent, Belgium. Here are some [photos](/travel#Gent) of the beautiful city of Gent. 
  - In Spring 2022, I helped organize a reading group on Asymptotically Good QLDPC Codes with Eugene Tang and Anand Natarajan.
  </div>
</details>

## Experiences {#exp}
- Program Committee services: QIP 2026, TQC 2026.
<!-- - Review Services: PRX, PRL, PRA, Quantum, NPJQI, FOCS, STOC, QIP, TQC, QEC, IEEE Information Theory... -->
- In Spring 2024, I was a visitor at the [Quantum Algorithms, Complexity, and Fault Tolerance Workshop](https://simons.berkeley.edu/programs/quantum-algorithms-complexity-fault-tolerance) hosted by [Simons Institute](https://simons.berkeley.edu/homepage) at UC Berkeley.
- I was a summer intern at [IBM Quantum](https://www.ibm.com/quantum) in 2022 and 2023, at [QuEra](https://www.quera.com/) in 2024, and at [Google Quantum AI](https://quantumai.google/) in 2026. 
- In Fall 2022, I was a TA for [Peter Shor's course on Quantum Computation](https://math.mit.edu/~shor/435-LN/).
- AT MIT, I taught recitations for Linear Algebra. At Carnegie Mellon, I taught recitations for Discrete Math, Concepts of Mathematics, and Calculus II. 

## Writings and Talks {#writings_and_talks}  

<blockquote class="epigraph">
  <p>The last thing one settles in writing a book is what one should put in first.</p>
  <cite>Pascal, <em>Pensées</em>, fragment 19</cite>
</blockquote>

<!-- ### Essays on Humanity, AI, and more -->

### Essays on Humanity and AI

1. __Mathematics and Science, Post AI__, Nov 2026. [[PDF]](files/Essays/Mathematics and Science, Post AI.pdf) 

1. __The Human Objective__, Sep 2026. [[PDF]](files/Essays/The-Human-Objective.pdf) 

### Talks
<!-- 1. __Modern Surgery Techniques__, 2026  
*Overlap with the tutorial below, with more technical focus on extractors, parallel surgery and fast surgery.*   -->

1. __Fault-tolerant Computation with QLDPC Code Surgery__, 2026  
*High-level overview of surgery methods that implement sequential and complex logic v.s. parallel and structured logic.*  
Presented at Harvard. [[Slides]](files/Talks/FTQC_with_Surgery.pdf)

1. __A Tutorial on Surgery and Surgery-based Architectures__, 2026  
*A technical introduction to modern code surgery methods, with discussions on architectural design. V2 has more details on extractors, parallel surgery and fast surgery.*  
Presented at [FTQT 2026](https://benasque.org/2026ftqt/), [FTLP 2026](https://sites.google.com/view/2026-yitp-logical-processing/home), Google QAI, Microsoft and MIT. [[Slides v1]](/files/Talks/Surgery_Tutorial_Benasque2026.pdf)  
Guest lecture at [MIT's QEC Course](https://zphy.github.io/teaching.html). [[Slides v2]](files/Talks/Modern_Surgery_Techniques.pdf)

1. __Building a Quantum Computer with QLDPC Codes__, 2026  
*High-level overview of recent architectural designs and resource estimations.*  
Presented at MIT, Simons Institute and [FOCS workshop on quantum architectures](https://sidjain.me/workshop/).  
[[Slides]](/files/Talks/Building_a_Quantum_Computer_with_QLDPC_codes.pdf), [[Recording]](https://simons.berkeley.edu/talks/sunny-zhiyang-he-mit-2026-07-23) 

1. __Challenges in Scalable Quantum Error Correction__, 2025  
*Motivates and discusses several theory problems in QEC, including lower bounds, addressable logic, and efficient sampling of QLDPC codes.*  
Presented at the Mathematics of Computation Workshop hosted by IBM. [[Slides]](files/Talks/Challenges_in_Scalable_QEC.pdf) 

Symbols: ($$*$$) mark alphabetical ordering of authors, $$\dagger$$ denotes joint first authors.

### Fault-Tolerant Quantum Operations and Architectures

1. __Efficient Logic with Ultra-High-Rate Quantum Codes__, 2026  
Nishad Maskara, Rohan Mehta, <span class="me">Z. He</span>, Varun Menon, J. Pablo Bonilla Ataides, <span class="nowrap">Mikhail D. Lukin</span>, Hengyun Zhou.  
Talk at MIT. [[arxiv]](https://arxiv.org/abs/2610.06749)

1. __Low-Overhead Quantum Error Correction with Boundary-Connected Planar__ <span class="nowrap">__Modules__, 2026</span>    
Oscar Higgott$$^\dagger$$, Hasan Sayginel$$^\dagger$$, Francisco J.H. Heras, <span class="me">Z. He</span>, Tomas Jochym-O'Connor, Andrew W. Senior, Lei M. Zhang, Thomas Edlich, James S. Spencer, Matt McEwen, Craig Gidney, Johannes Bausch, Pushmeet Kohli, Hartmut Neven.  
<span class="venue">QIP 2027, QEC 2026.</span>   
Talks at [FTQT 2026](https://benasque.org/2026ftqt/), Google.  
[[arxiv]](https://arxiv.org/abs/2610.03682), [[Oscar's Talk at QEC]](https://youtu.be/T8CvUVT1Wuk?si=VHba-k8vDGTB5Csz)

1. __Full Extractors for Logical Processing in Hypergraph Product Codes__, 2026  
John Blue, <span class="me">Z. He</span>, Hengyun Zhou, Isaac L. Chuang.  
Talk at March Meetings and MIT. 
[[arxiv]](https://arxiv.org/abs/2606.03507), [[Poster]](files/Posters/HGP-extractors-qec26.pdf)

1. __In-Situ Simultaneous Magic State Injection on Arbitrary CSS qLDPC Codes__, 2026  
Kun Liu, Shifan Xu, Tomas Jochym-O'Connor, <span class="me">Z. He</span>, Shraddha Singh, Yongshan Ding.  
[[arxiv]](https://arxiv.org/abs/2604.05126), [[Poster]](files/Posters/qec26_poster_qldpc_msi.pdf) 

1. __Parsimonious Quantum Low-Density Parity-Check Code Surgery__, 2026  
Andrew C. Yuan, Alexander Cowtan, <span class="me">Z. He</span>, Ting-Chun Lin, Dominic J. Williamson.  
[[arxiv]](https://arxiv.org/abs/2603.05082), [[Poster]](files/Posters/parsimonious-qec26.pdf)

1. __Constant-Time Surgery on 2D Hypergraph Product Codes with Near-Constant Space Overhead__, 2026  
Kathleen Chang$$^\dagger$$, <span class="me">Z. He</span>$$^\dagger$$, Theodore J. Yoder, Guanyu Zhu, Tomas Jochym-O'Connor.  
<span class="venue">QIP 2027, QEC 2026.</span>  
Talks at Yale, UMD, [Inria](https://team.inria.fr/qasar/), Stony Brooks, [FTQT 2026](https://benasque.org/2026ftqt/), and March Meetings.  
[[arxiv]](https://arxiv.org/abs/2603.02157), [[Slides]](/files/Talks/constant-time-surgery.pdf), [[Katie's Talk at Inria]](https://mybox.inria.fr/d/1bdad1a71d834f9a8f8a/), [[Katie's Talk at QEC]](https://youtu.be/a6kcCyTYvok?si=hcYNlYDyyXMToR-a)

1. __Distilling Magic States in the Bicycle Architecture__, 2026  
Shifan Xu, Kun Liu, Patrick J. Rall, <span class="me">Z. He</span>, Yongshan Ding.  
<span class="venue">International Symposium on Computer Architecture ([ISCA](https://iscaconf.org/isca2026/)) 2026.</span>  
<!-- *[ISCA 2026](https://iscaconf.org/isca2026/).*  -->
[[arxiv]](https://arxiv.org/abs/2602.20546), [[Poster]](files/Posters/MSD-BB-qec26.pdf)

1. __Fast and fault-tolerant logical measurements: Auxiliary hypergraphs and transversal surgery__, 2025  
Alexander Cowtan, <span class="me">Z. He</span>, Dominic J. Williamson, Theodore J. Yoder.    
<span class="venue">QIP 2027, QEC 2026.</span>  
[[arxiv]](https://arxiv.org/abs/2510.14895), [[Slides]](/files/Talks/constant-time-surgery.pdf), [[Alex's Talk at Coogee]](https://www.youtube.com/watch?v=LxzwhhbG71M), [[Katie's Talk at QEC]](https://youtu.be/a6kcCyTYvok?si=hcYNlYDyyXMToR-a)


1. __Extractors: QLDPC Architecture for Efficient Pauli-Based Computation__, 2025  
<span class="me">Z. He</span>, Alexander Cowtan, Dominic J. Williamson, Theodore J. Yoder.  
<!-- <span class="venue"><strong>Nature Physics (2026).</strong> QEC 2025, QIP 2026.</span>    -->
<span class="venue">QEC 2025, QIP 2026.</span>  
<span class="venue"><strong>Charles W. and Jennifer C. Johnson Prize (2026), MIT Mathematics</strong></span>  
Invited talk at the [Scalable QEC Workshop](https://error-correction-lab.github.io/QECWorkshop2025/) at IEEE Quantum Week (QCE 2025).  
<!-- Talk at [Quantum Algorithms, Complexity, and Fault Tolerance Reunion](https://simons.berkeley.edu/workshops/quantum-algorithms-complexity-fault-tolerance-reunion) at Simons Institute.   -->
Talks at Simons, MIT, IBM, Yale, Tufts, Xanadu, USydney, PsiQuantum, and Google.  
<!-- [DIMACS](http://dimacs.rutgers.edu/index.php/) -->
[[arxiv]](https://arxiv.org/abs/2503.10390), [[Slides]](files/Talks/Extractors.pdf), [[Talk at Simons]](https://www.youtube.com/watch?v=L6cDAbaW2Zs), [[Talk at QEC]](https://yale.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=06110e48-4bec-49c6-b499-b33000fe5424&start=3600.066), [[Poster at QMIT]](files/Posters/QMIT_Poster.pdf)

1. __Parallel Logical Measurements via Quantum Code Surgery__, 2025  
Alexander Cowtan, <span class="me">Z. He</span>, Dominic J. Williamson, Theodore J. Yoder.  
<span class="venue">QEC 2025, TQC 2025. PRX Quantum.</span>  
[[arxiv]](https://arxiv.org/abs/2503.05003), [[Alex's Talk at QEC]](https://yale.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=06110e48-4bec-49c6-b499-b33000fe5424&start=1833.065999), [[PRXQ]](https://journals.aps.org/prxquantum/accepted/10.1103/gj8x-n5gg)

1. __Experimental Demonstration of Logical Magic State Distillation__, 2024  
Pedro Sales Rodriguez$$^\dagger$$, John M. Robinson$$^\dagger$$, Paul Niklas Jepsen$$^\dagger$$, <span class="me">Z. He</span>, Casey Duckering, Chen Zhao, Kai-Hsin Wu, <label for="auth-toggle-1" style="cursor:pointer; text-decoration:underline; display:inline;">and 60 more authors</label><input type="checkbox" id="auth-toggle-1" style="display:none;"><span class="more-authors">: Joseph Campo, Kevin Bagnall, Minho Kwon, Thomas Karolyshyn, Phillip Weinberg, Madelyn Cain, Simon J. Evered, Alexandra A. Geim, Marcin Kalinowski, Sophie H. Li, Tom Manovitz, Jesse Amato-Grill, James I. Basham, Liane Bernstein, Boris Braverman, Alexei Bylinskii, Adam Choukri, Robert DeAngelo, Fang Fang, Connor Fieweger, Paige Frederick, David Haines, Majd Hamdan, Julian Hammett, Ning Hsu, Ming-Guang Hu, Florian Huber, Ningyuan Jia, Dhruv Kedar, Milan Kornjača, Fangli Liu, John Long, Jonathan Lopatin, Pedro L. S. Lopes, Xiu-Zhe Luo, Tommaso Macrì, Ognjen Marković, Luis A. Martínez-Martínez, Xianmei Meng, Stefan Ostermann, Evgeny Ostroumov, David Paquette, Zexuan Qiang, Vadim Shofman, Anshuman Singh, Manuj Singh, Nandan Sinha, Henry Thoreen, Noel Wan, Yiping Wang, Daniel Waxman-Lenz, Tak Wong, Jonathan Wurtz, Andrii Zhdanov, Laurent Zheng, Markus Greiner, Alexander Keesling, Nathan Gemelke, Vladan Vuletić, Takuya Kitagawa</span>, Sheng-Tao Wang, Dolev Bluvstein, Mikhail D. Lukin, Alexander Lukin, Hengyun Zhou, Sergio H. Cantú.  
<span class="venue"><strong>Nature (2025).</strong></span>  
Invited to the [Scalable QEC Workshop](https://error-correction-lab.github.io/QECWorkshop2025/) at IEEE Quantum Week (QCE 2025).  
Talks at QEC 2025, [Princeton PCTS](https://pcts.princeton.edu/events/2025/theoretical-and-experimental-advances-quantum-error-correction), [FTQC](https://les-houches-ftqc-workshop.alice-bob.com/), MIT, Harvard, and APS Meetings.  
[[arxiv]](https://arxiv.org/abs/2412.15165), [[Nature]](https://www.nature.com/articles/s41586-025-09367-3), [[Harry's talk at Princeton]](https://mediacentral.princeton.edu/media/Zhou%2C+Harry%2C+February+6%2C+2025%2C+%22Experimental+Demonstration+of+Logical+Magic+State+Distillation%22/1_9s8cg5ob), [[Harry's Talk at QEC]](https://yale.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=89a42325-e2ba-41f5-bdf7-b33001014596), [[Popular Mechanics]](https://www.popularmechanics.com/science/a65450326/magic-state-distillation/)   
<!-- [[Blog Post by QuEra]](https://www.quera.com/blog-posts/magic-state-distillation-on-logical-qubits),  -->
<!-- 1. __Permutation gates in the third level of the Clifford hierarchy__, 2024  
<span class="me">Z. He</span>, Luke Robitaille, Xinyu Tan.  
Talk at MIT. 
[[arxiv]](https://arxiv.org/abs/2410.11818), [[Poster at QIP & QEC]](files/Permutations_QEC_2025_poster.pdf)  -->

1. __Improved QLDPC Surgery: Logical Measurements and Bridging Codes__, 2024  
Andrew Cross, <span class="me">Z. He</span>, Patrick J. Rall, Theodore J. Yoder. ($$*$$)  
<span class="venue">QIP 2025. NPJ Quantum Information.</span>  
Talks at [Fault-Tolerant Quantum Technologies](https://www.benasque.org/2024ftqt/),  MIT, Harvard, IBM, and APS Meetings.  
[[arxiv]](https://arxiv.org/abs/2407.18393), [[Slides at QIP]](files/Talks/QLDPC_Surgery.pdf), [[Talk at QIP with Esha]](https://www.youtube.com/watch?v=42TYCtUMkD8), [[Poster]](files/Posters/surgery_qec2025_poster.pdf)
<!-- [[NPJ QI]]() -->

### Quantum Error Correction
1. __Layer codes as partially self-correcting quantum memories__, 2025  
Shouzhen Gu$$^\dagger$$, Libor Caha$$^\dagger$$, Shin Ho Choe, <span class="me">Z. He</span>, Aleksander Kubica, Eugene Tang.  
<span class="venue">QIP 2026, AQIS 2026. PRL.</span>  
Talks at MIT, [SQuInT 2025](https://squint.unm.edu/events/2025.html), [YITP](https://sites.google.com/view/2025-yitp-logical-gates/home), [Princeton PCTS](https://pcts.princeton.edu/events/2025/theoretical-and-experimental-advances-quantum-error-correction), [Inria](https://team.inria.fr/qasar/), and [MCQST 2025](https://www.mcqst.de/conference2025/)   
[[arxiv]](https://arxiv.org/abs/2510.06659), [[Alex's Talk at Princeton]](https://mediacentral.princeton.edu/media/Kubica%2C+Alex%2C+February+5%2C+2025%2C+%22Quantum+memories+and+self-correction%22/1_kit0egwf), [[Libor's Talk at Munich]](https://www.youtube.com/watch?v=Hkl_IcdhAmQ)

1. __Characterization of permutation gates in the 3rd level of the Clifford hierarchy__, 2025  
<span class="me">Z. He</span>, Luke Robitaille, Xinyu Tan. ($$*$$)  
<span class="venue">TQC 2026.</span>  
Talk at MIT. [[arxiv]](https://arxiv.org/abs/2510.04993), [[Poster]](files/Posters/Permutations_QEC_2025_poster.pdf), [[TQC]](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.TQC.2026.2)

1. __Composable Quantum Fault-Tolerance__, 2025  
<span class="me">Z. He</span>, Quynh T. Nguyen, Christopher A. Pattison.    
<span class="venue">QEC 2025.</span>  
Talks at IQC, Foxconn Research.  
[[arxiv]](https://arxiv.org/abs/2508.08246), [[Slides]](files/Talks/Composable_FT_slides.pdf), [[Talk at Foxconn]](https://www.youtube.com/watch?v=ZvPMA6UOwmA), [[Chris's Talk at QEC]](https://yale.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=9a6e106f-5f21-417f-8bd9-b33000f3e782&start=1905.061)

1. __Machine Learning Decoding of Circuit-Level Noise for Bivariate Bicycle Codes__, <span class="nowrap">2025</span>  
John Blue, Harshil Avlani, <span class="me">Z. He</span>, Liu Ziyin, Isaac L. Chuang.  
<span class="venue">Quantum Journal.</span>  
[[arxiv]](https://arxiv.org/abs/2504.13043), [[Poster]](files/Posters/decoder_qip25_poster.pdf), [[Quantum]](https://quantum-journal.org/papers/q-2026-06-30-2149/)

1. (I)&nbsp; __Quantum Codes with Addressable and Transversal Non-Clifford Gates__, 2025   
(II) __Asymptotically Good Quantum Codes with Addressable and Transversal__  
__Non-Clifford Gates__, 2025  
<span class="me">Z. He</span>, Vinod Vaikuntanathan, Adam Wills, Rachel Yun Zhang. ($$*$$)   
<span class="venue">QEC 2025, QIP 2026.</span>  
Talks at MIT, [Coogee 2025](https://quantum.sydney.edu.au/coogee25/), [YITP](https://sites.google.com/view/2025-yitp-logical-gates/home), [Asia Pacific QEC](https://www.youtube.com/@AsiaPacificQEC/videos), and [Inria](https://team.inria.fr/qasar/).  
[[arxiv I]](https://arxiv.org/abs/2502.01864), [[arxiv II]](https://arxiv.org/abs/2507.05392), [[Slides]](/files/Talks/AddressableCCZ.pdf), [[Adam's Talk at APQEC]](https://www.youtube.com/watch?v=V9U_OJ5mZjI&t=7s), [[Rachel's Talk at QEC]](https://yale.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=47537f46-5540-41bc-bea2-b3300101875e)

1. __Single-shot decoding of good quantum LDPC codes__, 2023  
Shouzhen Gu, Eugene Tang, Libor Caha, Shin Ho Choe, <span class="me">Z. He</span>, Aleksander Kubica.  
<span class="venue">QEC 2023, TQC 2024. Communications in Mathematical Physics.</span>  
Talk at [Advances in Quantum Coding Theory](https://simons.berkeley.edu/workshops/advances-quantum-coding-theory) at Simons Institute.  
[[arxiv]](https://arxiv.org/abs/2306.12470), [[Shouzhen's Talk at Simons]](https://www.youtube.com/watch?v=ee3RmbNSBvc), [[Slides at TQC]](files/Talks/SingleShotDecoding.pdf), [[Talk at TQC]](https://www.youtube.com/watch?v=RUClShhrqUQ), [[CMP]](https://link.springer.com/article/10.1007/s00220-024-04951-6)

1. __Quantum Locally Testable Code with Constant Soundness__, 2022  
Andrew Cross, <span class="me">Z. He</span>, Anand Natarajan, Mario Szegedy, Guanyu Zhu. ($$*$$)   
<span class="venue">QIP 2023. Quantum Journal.</span>  
Talks at MIT, Tufts, APS March Meetings, and IBM.  
[[arxiv]](https://arxiv.org/abs/2209.11405), [[Talk at QIP]](https://www.youtube.com/watch?v=iFoAmifvfto), [[Quantum]](https://quantum-journal.org/papers/q-2024-10-18-1501/)

### Graph Algorithms

1. __Breaking the $$n^k$$ Barrier for Minimum $$k$$-cut on Simple Graphs__, 2021  
<span class="me">Z. He</span>, Jason Li. ($$*$$)    
<span class="venue">STOC 2022.</span>  
[[arxiv]](https://arxiv.org/abs/2111.03221), [[Talk at STOC]](https://www.youtube.com/watch?v=Uo9ff0Tq2Fo), [[STOC]](https://dl.acm.org/doi/10.1145/3519935.3519948)

1. __Near-linear-time, Optimal Vertex Cut Sparsifier in Directed Acyclic Graphs__, 2020  
<span class="me">Z. He</span>, Jason Li, Magnus Wahlström. ($$*$$)    
<span class="venue">European Symposium on Algorithms (ESA) 2021, <strong>Best Paper Award</strong>.</span>  
[[arxiv]](https://arxiv.org/abs/2011.13485), [[ESA]](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.ESA.2021.52)

### Combinatorics

1. __A New Upper Bound on Extremal Number of Even Cycles__, 2020  
<span class="me">Z. He</span>.   
<span class="venue">The Electronic Journal of Combinatorics.</span>  
Talk at CMU. [[arxiv]](https://arxiv.org/abs/2009.04590), [[EJC]](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v28i2p41)

1. __Hypergraphs with Few Berge Paths of Fixed Length between Vertices__, 2018  
<span class="me">Z. He</span>, Michael Tait. ($$*$$)   
<span class="venue">SIAM Journal on Discrete Mathematics.</span>  
[[arxiv]](https://arxiv.org/abs/1807.10177), [[SIAM]](https://epubs.siam.org/doi/10.1137/18M1203389)

### Notes and Others
<!-- - A [tutorial on surgery and surgery-based architectures](/files/Talks/Surgery_Tutorial_Benasque2026.pdf), presented at [FTQT 2026](https://benasque.org/2026ftqt/) in Benasque.
- An overview talk on modern QLDPC architectures: [Building a Quantum Computer with QLDPC Codes](/files/Talks/Building_a_Quantum_Computer_with_QLDPC_codes.pdf). [[Recording]](https://simons.berkeley.edu/talks/sunny-zhiyang-he-mit-2026-07-23) -->
- AI-derived proof of a fun observation, with human proofread and edits: [Round-robin CCZ is All You Need](/files/Notes/Round-robin-CCZ.pdf)
- Master's Thesis: [On Extremal Combinatorics and Its Applications in Matroid Theory](/files/MSThesis.pdf)
