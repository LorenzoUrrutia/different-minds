# Wording report: facts stated directly

December 23, 2026. Nothing is pushed.

**235 sentences and list lead-ins changed on 21 pages.** `real-voices.html` named no sources, so it didn't change. No page description and no script used the old style. Every source cited on a page before is still cited there, and the source lists, quiz answers, simulation tasks and design are the same.

## Checks

- **Fact-checker, changed sentences only:** it reported 6 problems, 7 minor points and 5 sentences close to their source. I made 20 fixes. On the recheck 19 passed, and one (dysgraphia, "Many schools...") was still too close to its source. I replaced it with the checker's own suggested wording, which wasn't rechecked again.
- **Left as it was:** the checker suggested adding "one expert said" to the reading sentences on the dyslexia simulation page [114]. See "Not sure about".
- **`npm test`:** 309 passed. No test expected the old wording, so no test changed.
- **Looked at, 1440px and 390px:** `dyslexia.html`, `adhd-eval.html` and the dyscalculia reflection. Nothing is cut off or out of place.
- **Skipped, as you asked:** other browsers, the full reviews and replaying the simulations.

## Rules updated

- `CLAUDE.md`: new section "Stating facts and naming sources".
- `.claude/skills/topic-page/SKILL.md`: the old rule to credit sources in the sentence is gone. I also corrected an outdated line there about the myth card results.
- `.claude/agents/fact-checker.md`: a missing name isn't an error; a stronger claim or a lost hedge is.
- `docs/facts.md`: one note that this changes page wording only. No fact changed.

## Names kept, and why

| Page | Name | Why |
| --- | --- | --- |
| `adhd.html`, Diagnosis | American Academy of Pediatrics | Testing recommendation |
| `adhd.html`, What helps | American Academy of Pediatrics, once in the introduction | Treatment recommendations for each age |
| `adhd.html`, What helps | CDC: behavior therapy, and children under 6 | Treatment. Named more than once because the CDC and the pediatricians recommend slightly different things for young children |
| `adhd.html`, Medication | Food and Drug Administration | Part of the fact ("approved by the FDA") |
| `adhd-eval.html`, What happens | American Academy of Pediatrics; National Institute of Mental Health | They differ on testing thinking skills |
| `adhd-eval.html`, What the results tell you | CDC and American Academy of Pediatrics | Testing recommendation. The CDC's version names the DSM-5-TR; the guideline itself names the DSM-5 |
| `adhd-eval.html`, How to ask | American Academy of Pediatrics; CDC | Who should be evaluated, and where to start |
| `adhd-inattentive.html` | American Academy of Pediatrics | Recommendation about girls, and one side of a debated question |
| `dyslexia.html`, Diagnosis | International Dyslexia Association | Testing recommendation |
| `dyslexia.html`, What helps | International Dyslexia Association | Teaching recommendation (Structured Literacy) |
| `dyslexia-eval.html`, three sections | International Dyslexia Association, once in each | Testing recommendations |
| `dyscalculia.html`, Diagnosis | U.S. Department of Education | Screening recommendation, credited to its expert panel |
| `dyscalculia.html`, Teachers | U.S. Department of Education | Teaching recommendations |
| `dyscalculia.html`, Parents | American Psychiatric Association | Treatment |
| `dyscalculia.html`, `dyscalculia-eval.html` | American Psychiatric Association's manual | Name of a manual, with its official wording |
| `dyscalculia-eval.html`, What happens | American Psychiatric Association | Testing recommendation |
| `dysgraphia.html`, What helps | International Dyslexia Association | Recommendation about early help |
| `dysgraphia.html`, laptop card | International Dyslexia Association | A position on whether accommodations are fair |
| `speech-language.html`, card 2 | American Speech-Language-Hearing Association | Testing recommendation |
| Several pages | IDEA, Section 504, DSM, DSM-5, DSM-5-TR | Laws and manuals |

Some points keep a description in place of a name:

- **One person's or group's view:** "one doctor" (ADHD overdiagnosis), "one researcher" (tests for adults and the dyslexia card on dyscalculia pages; hidden DLD), "one organization's view" (dysgraphia in public schools), "one educator" (timers).
- **Single papers:** given by year and kind, such as "a 2019 study of 55 children" or "a 2007 fact sheet".

## Not sure about

1. **Dyslexia simulation page, slow reading [114].** The three sentences come from one expert's 2019 answer to a parent. They keep "may", "many" and "can", but no longer say it was one person. The checker would add "one expert said". I left it direct because the source gives these as facts.
2. **The 2007 dyslexia fact sheet [9].** `CLAUDE.md` asks for the year on older claims. I kept "2007" once on `dyslexia-spectrum.html` and once on the dyslexia simulation page. Other sentences using [9] show the year only in Read more.
3. **"Dyslexia is a specific learning disability" and the same line for dysgraphia.** These are now plain statements. The dysgraphia page still says the DSM no longer lists it as an official diagnosis.
4. **"Laziness and lack of motivation aren't the problem" (ADHD) and "Bad parenting does not cause ADHD."** They match the source, but read firmer without a name. The 2020 review follows the parenting sentence with the more careful version.
5. **Signs of dyscalculia before school.** This came from one math teacher's comment. The sentence says "may" twice but no longer says who said it.
6. **`processing-speed.html`, Teachers.** "Understood suggests that teachers:" became "Teachers can:". These are classroom tips, so I treated them like the ones on the dysgraphia page.

## Every change

"¶" marks a paragraph break. "(removed)" means the sentence only introduced a source and held no fact of its own.

### adhd-combined.html: 3 sentences

| Before | After |
| --- | --- |
| The National Institute of Mental Health says ADHD symptoms may change with age. What it says here is about ADHD in general, not only the combined type. [55] | ADHD symptoms may change with age. [55] What follows is about ADHD in general, not only the combined type. |
| A supplement to the American Academy of Pediatrics' 2019 guideline explains how the signs are counted. | (removed) |

### adhd-eval.html: 10 sentences

| Before | After |
| --- | --- |
| The website Understood says someone who evaluates children for ADHD may not be qualified to check for learning differences, or for mental health issues such as anxiety and depression. | Someone who evaluates children for ADHD may not be qualified to check for learning differences, or for mental health issues such as anxiety and depression. |
| A child's evaluation usually adds up to about three hours, Understood says. | A child's evaluation usually adds up to about three hours. |
| It says these can help show what a person does well or finds hard, and whether a learning disability may be involved. [55] | These can help show what a person does well or finds hard, and whether a learning disability may be involved. [55] |
| Understood says the evaluator asks about the child's health history, and might also ask about sleep and development. | The evaluator asks about the child's health history, and might also ask about sleep and development. |
| Understood says parents answer questionnaires about their child. | Parents answer questionnaires about their child. |
| The National Institute of Mental Health says ADHD often comes with other conditions, and that the overlap can complicate both diagnosis and treatment. [51] | ADHD often comes with other conditions, and the overlap can complicate both diagnosis and treatment. [51] |
| The National Institute of Mental Health describes three types of ADHD: mostly inattention, mostly hyperactivity and impulsivity, or both. [55] | There are three types of ADHD: mostly inattention, mostly hyperactivity and impulsivity, or both. [55] |
| The CDC says the American Academy of Pediatrics' guideline recommends an evaluation for children and teens ages 4 to 18 who have trouble with schoolwork or behavior and show inattention, hyperactivity or impulsivity. [8] | The American Academy of Pediatrics' guideline recommends an evaluation for children and teens ages 4 to 18 who have trouble with schoolwork or behavior and show inattention, hyperactivity or impulsivity. [8] |
| Understood's advice on school evaluations in general is to ask for a free one with a formal letter. For a child in private school, Understood suggests checking who pays, how requests work, and whether the school has to offer a free evaluation at all. [107] | Families can ask a school for a free evaluation by sending a formal letter. For a child in private school, they should check who pays, how requests work, and whether the school has to offer a free one at all. [107] |

### adhd-hyperactive-impulsive.html: 5 sentences

| Before | After |
| --- | --- |
| The CDC's examples include finding it hard to sit through a meal or homework. | Sitting through a meal or homework can be hard, for example. |
| The CDC adds that accidents and injuries may be more common among people who are impulsive. [54] | Accidents and injuries may also be more common among people who are impulsive. [54] |
| The National Institute of Mental Health says hyperactivity and impulsivity are the symptoms children with ADHD show most. | In children, hyperactivity and impulsivity are the symptoms seen most. |
| It also says boys and men tend to show more of these symptoms than girls and women do. [55] | Boys and men tend to show more of these symptoms than girls and women do. [55] |
| A supplement to the American Academy of Pediatrics' 2019 guideline explains how the signs are counted. | (removed) |

### adhd-inattentive.html: 6 sentences

| Before | After |
| --- | --- |
| Understood's article on inattentive ADHD in women says other people may think the person is careless, forgetful or "spacey." [57] | In women, for example, inattentive ADHD may make other people think the person is careless, forgetful or spaced out. [57] |
| In children with ADHD, the National Institute of Mental Health says, inattention often stands out more as school and social life ask more of them. [55] | In children with ADHD, inattention often stands out more as school and social life ask more of them. [55] |
| Understood says studies link impulsive behavior, often seen in boys, with more disruption than inattentive behavior, often seen in girls. | Studies link impulsive behavior, often seen in boys, with more disruption than inattentive behavior, often seen in girls. |
| A supplement to the American Academy of Pediatrics' 2019 guideline explains how the signs are counted. | (removed) |
| Understood calls ADD an outdated name, replaced by ADHD in 1987. It says the current name for ADD is inattentive type ADHD. [56] | ADD is an outdated name that ADHD replaced in 1987. The current name for ADD is inattentive type ADHD. [56] |

### adhd.html: 21 sentences

| Before | After |
| --- | --- |
| The National Institute of Mental Health says that in some adults, symptoms become less severe and get in the way less. [55] | In some adults, symptoms become less severe and get in the way less. [55] |
| There are three types of ADHD. The CDC calls them presentations. [54] | There are three types of ADHD, also called presentations. [54] |
| Understood says bad parenting does not cause ADHD. [58] | Bad parenting does not cause ADHD. [58] |
| Understood says brain imaging studies show that the brain develops in a similar way in children with and without ADHD, but at a different rate. | Brain imaging studies show much the same path of development in children with and without ADHD, but on a different timetable. |
| The CDC lists exposure to lead and other environmental risks during pregnancy or at a young age; alcohol and tobacco use during pregnancy and other pregnancy-related factors; child health conditions, including head injuries; and parental mental health and family environment. [50] | Other possible risk factors include exposure to lead and other environmental risks during pregnancy or at a young age; alcohol and tobacco use during pregnancy and other pregnancy-related factors; child health conditions, including head injuries; and parental mental health and family environment. [50] |
| For children and teens ages 4 to 18, the CDC says the American Academy of Pediatrics' guideline recommends that health care providers hear from the adults around the child: parents or guardians, school staff, and any mental health workers who are part of the child's care. | For children and teens ages 4 to 18, the American Academy of Pediatrics' guideline recommends that health care providers hear from the adults around the child: parents or guardians, school staff, and any mental health workers who are part of the child's care. |
| These are general recommendations from the American Academy of Pediatrics and the CDC, not advice for any one child. | These are general recommendations from the American Academy of Pediatrics and, where it is named, the CDC. They aren't advice for any one child. |
| The CDC calls behavior therapy an effective treatment for ADHD. It says the therapy can help with a child's self-esteem and self-control as well as their behavior. [63] | The CDC considers behavior therapy an effective treatment for ADHD. It can help with a child's self-esteem and self-control as well as their behavior. [63] |
| For ages 4 to 5, the American Academy of Pediatrics recommends starting with evidence-based parent training in behavior management, behavioral classroom interventions, or both, if available. [9b] | For ages 4 to 5, the recommended starting point is evidence-based parent training in behavior management, behavioral classroom interventions, or both, if available. [9b] |
| The American Academy of Pediatrics recommends medication approved by the Food and Drug Administration (FDA), along with parent training, behavioral classroom interventions, or preferably both. [9b] | Medication approved by the Food and Drug Administration (FDA) is recommended, along with parent training, behavioral classroom interventions, or preferably both. [9b] |
| For ages 12 to 17, the American Academy of Pediatrics recommends FDA-approved medication, with the teen's agreement. It also encourages evidence-based training interventions, behavioral interventions, or both, if available. [9b] | For ages 12 to 17, FDA-approved medication is recommended, with the teen's agreement. Evidence-based training interventions, behavioral interventions, or both are also encouraged, if available. [9b] |
| For ages 6 to 17, the American Academy of Pediatrics says every treatment plan needs to include educational interventions and individual supports. | For ages 6 to 17, the recommendation is for every treatment plan to include educational interventions and individual supports. |
| The CDC says a 504 plan gives a child services and changes to the setting they learn in, so that their needs are met as adequately as other students' needs are. [116] | A 504 plan gives a child services and changes to the setting they learn in, so that their needs are met as adequately as other students' needs are. [116] |
| One classroom approach the CDC describes is behavioral classroom management. | One classroom approach is behavioral classroom management. |
| Dr. James Best, who chaired a child and young people's health group in 2021, said ADHD "has been underdiagnosed previously, and possibly still is." [11b] | One doctor, who chaired a child and young people's health group in 2021, said ADHD had been underdiagnosed in the past and might still be. [11b] |
| Understood says girls are more likely to be overlooked, and that researchers believe ADHD is about as common in girls as in boys. [58] [57] A supplement to the American Academy of Pediatrics' 2019 guideline says the gap appears to be mainly because ADHD is more common in boys, though less hyperactivity in girls may explain part of it. [8b] | The reason for the gap is debated. In one view, girls are more likely to be overlooked, [58] and researchers believe ADHD is about as common in girls as in boys. [57] In the other, the gap appears to be mainly because ADHD is more common in boys, though less hyperactivity in girls may explain part of it. [8b] |
| Understood says laziness and lack of motivation aren't the problem. | Laziness and lack of motivation aren't the problem. |

### dyscalculia-eval.html: 14 sentences

| Before | After |
| --- | --- |
| To find out whether a child has dyscalculia, an evaluation by a specialist is needed, according to the website Understood. [91] | Finding out whether a child has dyscalculia takes an evaluation by a specialist. [91] |
| Understood says adults can be tested by a private specialist, such as a psychologist, psychiatrist or neuropsychologist. Researcher Daniel Ansari says dyscalculia has no test made for adults, so Understood expects that an evaluator would probably rely on ones like those children and teens take. [91] | Adults can be tested by a private specialist, such as a psychologist, psychiatrist or neuropsychologist. One researcher says dyscalculia has no test made for adults, so an evaluator would probably rely on ones like those children and teens take. [91] |
| Understood says to expect a few hours of testing in a child's full evaluation for learning disabilities, often split across several days, since it checks much more than math. [91] | A child's full evaluation for learning disabilities usually means a few hours of testing, often split across several days, since it checks much more than math. [91] |
| It says standardized testing isn't always needed for people over 17. | For people over 17, standardized testing isn't always needed. |
| The American Psychiatric Association says observation, interviews, family history and school reports are used together to diagnose specific learning disorders. [88] | Interviews, school reports, family history and observation are used together to diagnose specific learning disorders. [88] |
| Understood says math tests may look at calculating, recalling math facts quickly and accurately, doing math in your head, and working out how to solve a word problem. [92] | Math tests may look at calculating, recalling math facts quickly and accurately, doing math in your head, and working out how to solve a word problem. [92] |
| The association says that for a specific learning disorder to be diagnosed, the difficulties can't be due to something else, such as intellectual disability, vision or hearing problems, or a lack of teaching. [88] | For a specific learning disorder to be diagnosed, the difficulties can't be due to something else, such as intellectual disability, vision or hearing problems, or a lack of teaching. [88] |
| Understood says the evaluator considers all the math results as a whole, and should also consider them alongside other tests, such as intelligence tests. | The evaluator considers all the math results as a whole, and should also consider them alongside other tests, such as intelligence tests. |
| Understood says the tests show which math skills are weak, and what a child is good at too. [91] | The tests show which math skills are weak, and what a child is good at too. [91] |
| In the American Psychiatric Association's manual, it is specific learning disorder "with impairment in mathematics." The association notes that this is dyscalculia. [88] | In the American Psychiatric Association's manual, dyscalculia is listed as specific learning disorder "with impairment in mathematics." [88] |
| Understood says families don't pay for an evaluation at a public school. | Families don't pay for an evaluation at a public school. |
| Understood's advice on school evaluations in general is to ask for a free one with a formal letter. For a child in private school, Understood suggests checking who pays, how requests work, and whether the school has to offer a free evaluation at all. [107] | Families can ask a school for a free evaluation by sending a formal letter. For a child in private school, they should check who pays, how requests work, and whether the school has to offer a free one at all. [107] |

### dyscalculia-symptoms.html: 14 sentences

| Before | After |
| --- | --- |
| Understood says dyscalculia can be hard to spot. | Dyscalculia can be hard to spot. |
| Understood says a child needs an evaluation by a specialist to know. [91] | For a child, finding out takes an evaluation by a specialist. [91] |
| Understood says a child can already have trouble with number sense in preschool. | A child can already have trouble with number sense in preschool. |
| The authors of a 2019 article on the German clinical guideline say the difficulties typically get worse as the math gets harder. | The difficulties typically get worse as the math gets harder. |
| The signs for children and teens come from an Understood checklist. | The signs for children and teens come from a checklist. |
| The authors of a 2019 article on the German clinical guideline say it doesn't point to dyscalculia on its own, because it normally helps people memorize math facts and learn good ways to calculate. | It doesn't point to dyscalculia on its own, because it normally helps people memorize math facts and learn good ways to calculate. |
| They say making mistakes isn't a sign in itself either. | Making mistakes isn't a sign in itself either. |
| Understood says adults who struggled with math as children may still have trouble with life skills that use math, whether or not they were ever diagnosed. | Adults who struggled with math as children may still have trouble with life skills that use math, whether or not they were ever diagnosed. |
| The American Psychiatric Association uses the word dyscalculia for the math form of a wider diagnosis, specific learning disorder. | Dyscalculia is the math form of a wider diagnosis, specific learning disorder. |
| The authors of the 2019 article say people with dyscalculia often have trouble processing numbers and quantities as well. [21] Understood's common signs also include trouble estimating time and judging speed or distance. [91] | People with dyscalculia often have trouble processing numbers and quantities as well. [21] Other common signs include trouble estimating time and judging speed or distance. [91] |
| Understood says dyscalculia can cause trouble outside math as well. | Dyscalculia can cause trouble outside math as well. |
| It also lists these common challenges: [91] | Other common challenges: [91] |
| The 2019 article also reports much weaker results on tasks such as remembering where dots sit in a grid. | Much weaker results have also been found in people with dyscalculia on tasks such as remembering where dots sit in a grid. |

### dyscalculia.html: 23 sentences

| Before | After |
| --- | --- |
| The website Understood says even the most basic skills can be hard, such as telling which number is bigger or estimating an amount. It describes dyscalculia as a lifelong learning disorder. [91] | Even the most basic skills can be hard, such as telling which number is bigger or estimating an amount. Dyscalculia is a lifelong learning disorder. [91] |
| A 2019 article on the German clinical guideline says about 30–40% of people with dyscalculia also have a reading and/or spelling disorder (dyslexia). [21] | By one 2019 estimate, about 30–40% of people with dyscalculia also have a reading and/or spelling disorder (dyslexia). [21] |
| The authors of the 2019 article say 3–7% of children, adolescents and adults have dyscalculia. [21] | A 2019 article on the German clinical guideline estimates that 3–7% of children, adolescents and adults have dyscalculia. [21] |
| Understood says every kid finds math hard at times, but kids with dyscalculia have much more trouble than others their age. [94] | Every kid finds math hard at times, but kids with dyscalculia have much more trouble than others their age. [94] |
| Understood says the exact causes of dyscalculia aren't known. [91] | The exact causes of dyscalculia aren't known. [91] |
| According to math teacher Brendan Hodnett, as reported by Understood, parents may be able to spot signs even before school starts. | Some signs may show up before school starts, and parents may be able to spot them. |
| A 2009 practice guide for elementary and middle schools, written by an expert panel and published by the U.S. Department of Education's Institute of Education Sciences, recommended that schools and districts screen all students to find those at risk for potential math difficulties. [93] | In a 2009 guide for elementary and middle schools, published by the U.S. Department of Education, an expert panel recommended that schools and districts screen all students to find those at risk for potential math difficulties. [93] |
| Understood says only a specialist's evaluation can show whether a child has dyscalculia. | Only a specialist's evaluation can show whether a child has dyscalculia. |
| The American Psychiatric Association says specific learning disorders are diagnosed by putting together interviews, observation, school reports and family history. | Specific learning disorders are diagnosed by putting together interviews, observation, school reports and family history. |
| Understood says evaluations at public schools are free and fall under IDEA, the special education law. | Evaluations at public schools are free and fall under IDEA, the special education law. |
| Understood says dyscalculia won't simply disappear, but some ways of teaching can make math easier to learn. | Dyscalculia won't simply disappear, but some ways of teaching can make math easier to learn. |
| Understood says accommodations (supports at school) can include a calculator for tests, extra time to finish work, and graphic organizers. [91] | Accommodations (supports at school) can include a calculator for tests, extra time to finish work, and graphic organizers. [91] |
| Understood says public schools evaluate children for dyscalculia for free. [91] | Public schools evaluate children for dyscalculia for free. [91] |
| It also says dyscalculia can lower self-esteem and limit choices later in life, and that support at school can help prevent this. [91] | Dyscalculia can hurt a person's self-esteem and leave them with fewer options later on. Support at school can help prevent this. [91] |
| Understood says dyscalculia and math anxiety are two different things, though math often brings up strong feelings in kids with dyscalculia. [94] | Dyscalculia and math anxiety are two different things, though math often brings up strong feelings in kids with dyscalculia. [94] |
| The authors say their findings suggest the two problems "largely dissociate," which means they mostly occur separately. [23] | The findings suggest the two problems mostly occur separately. [23] |
| Understood says dyscalculia won't simply disappear, but people who have it can still learn to use numbers and do math tasks. | Dyscalculia won't simply disappear, but people who have it can still learn to use numbers and do math tasks. |
| The authors of a 2019 article on the German clinical guideline report that help focused on specific math skills showed benefits in studies. [21] | In studies, help focused on specific math skills showed benefits. [21] |
| Understood says laziness isn't what makes math hard for people with dyscalculia. [91] | Laziness isn't what makes math hard for people with dyscalculia. [91] |
| The International Dyslexia Association defines dyslexia as a specific learning disability with difficulties in word reading, spelling or both. [1] | Dyslexia is a specific learning disability with difficulties in word reading, spelling or both. [1] |
| But researcher Daniel Ansari, PhD, writing for Understood in 2019, said there are still big differences between them, and that parents and educators can't approach them the same way. [95] | Even so, they differ in major ways. In a 2019 article, one researcher argued that parents and educators need a different approach for each. [95] |
| Understood says low intelligence isn't what makes math hard for people with dyscalculia. [91] | Low intelligence isn't what makes math hard for people with dyscalculia. [91] |

### dysgraphia.html: 23 sentences

| Before | After |
| --- | --- |
| The International Dyslexia Association says a child with dysgraphia may have trouble with handwriting only, with spelling only (without reading problems), or with both. | Dysgraphia isn't always described the same way. By one description, a child with dysgraphia may have trouble with handwriting only, with spelling only (without reading problems), or with both. |
| Understood says ADHD is often found together with dysgraphia. | ADHD is often found together with dysgraphia. |
| The International Dyslexia Association says dysgraphia may occur alone, but that children who have it usually have other problems too, such as difficulty with written expression. It calls dysgraphia a specific learning disability and says both diagnosis and treatment are possible. [48] | Dysgraphia may occur alone, but children who have it usually have other problems too, such as difficulty with written expression. It is a specific learning disability, and both diagnosis and treatment are possible. [48] |
| Understood says many experts see dysgraphia as trouble with a set of skills called transcription: handwriting, typing and spelling. | Many experts see dysgraphia as trouble with a set of skills called transcription: handwriting, typing and spelling. |
| Understood says trouble with motor skills is often the cause, and that help can improve those skills. | By one account, trouble with motor skills is often the cause. Help can improve those skills. |
| The International Dyslexia Association says research so far shows that orthographic coding is often impaired in dysgraphia. | Research so far shows that people with dysgraphia often have trouble with orthographic coding. |
| The International Dyslexia Association says a student's ideas, or the content of their writing, may not be affected. [48] | A student's ideas, or the content of their writing, may not be affected. [48] |
| The National Institute of Child Health and Human Development says dysgraphia may be the reason when a child has very poor handwriting, or trouble writing, and doesn't grow out of it. [110] | When a child has very poor handwriting, or trouble writing, and doesn't grow out of it, dysgraphia may be the reason. [110] |
| The International Dyslexia Association says that, in general, public schools aren't both identifying children with dysgraphia and teaching them in the way they need. | One organization's view is that, in general, public schools aren't both identifying children with dysgraphia and teaching them in the way they need. |
| Understood's classroom accommodations for dysgraphia include: [27] | Classroom accommodations for dysgraphia can include: [27] |
| The International Dyslexia Association says many schools offer students with dysgraphia accommodations in testing and teaching, but that they also need to keep being taught handwriting, spelling and composition explicitly. [48] | Many schools give students with dysgraphia accommodations for tests and lessons. Those don't replace teaching: handwriting, spelling and composition still have to be taught directly, and the teaching has to continue. [48] |
| Messy handwriting is one of the main signs, but Understood says many experts see dysgraphia as trouble with typing and spelling too. [26] The International Dyslexia Association says it is a specific learning disability, and that a child who has it may have impaired spelling only, without reading problems. [48] The American Speech-Language-Hearing Association says handwriting is a written language skill as well as a motor skill. [46] | Messy handwriting is one of the main signs, but many experts see dysgraphia as trouble with typing and spelling too. [26] It is a specific learning disability, and a child who has it may have trouble with spelling only, without reading problems. [48] Handwriting itself is a written language skill as well as a motor skill. [46] |
| The International Dyslexia Association says poor writing is often wrongly put down to laziness or lack of motivation. It says teachers wrongly think a bright student who can't write must not be trying. [48] | Poor writing is often wrongly put down to laziness or lack of motivation. When a bright student can't write, teachers can wrongly think the student must not be trying. [48] |
| Understood lists a laptop in class as an accommodation for dysgraphia. [27] The International Dyslexia Association calls dysgraphia a specific learning disability. [48] Its fact sheet on dyslexia says accommodations for students with dyslexia and other learning disabilities "do not give an unfair advantage." [118] Understood says an accommodation changes the way a student learns. | Using a laptop in class is one accommodation for dysgraphia. [27] Dysgraphia is a specific learning disability. [48] The International Dyslexia Association's position is that accommodations for students with dyslexia and other learning disabilities aren't an unfair advantage. [118] An accommodation changes the way a student learns. |
| Understood says people who struggle with written expression don't necessarily have trouble expressing themselves when they speak. | People who struggle with written expression don't necessarily have trouble expressing themselves when they speak. |
| The International Dyslexia Association says these errors are symptoms of handwriting problems, not causes. | These errors are symptoms of handwriting problems, not causes. |

### dyslexia-eval.html: 14 sentences

| Before | After |
| --- | --- |
| The International Dyslexia Association says the people who assess dyslexia come from several fields. | The people who assess dyslexia come from several fields. |
| The International Dyslexia Association says no single test measures every reading skill. [73] The website Understood says evaluators can choose from more than one test for the same skill. [69] | No single test measures every reading skill, [73] and evaluators can choose from more than one test for the same skill. [69] |
| The association also says an intelligence test isn't required to identify dyslexia. It is needed for some students whose strengths and difficulties are harder to sort out, such as gifted students who also have dyslexia. [72] | An intelligence test isn't required to identify dyslexia, but the International Dyslexia Association says some students need one. These are students whose strengths and difficulties are harder to sort out, such as gifted students who also have dyslexia. [72] |
| Understood says a psychologist also checks for other causes of trouble with learning, such as ADHD or a mental health issue. [70] | A psychologist also checks for other possible causes of trouble with learning, such as ADHD or a mental health issue. [70] |
| Understood says families may wait a few weeks for it. [69] | Families may wait a few weeks for it. [69] |
| An International Dyslexia Association fact sheet says that if a student is diagnosed, the report recommends specially designed teaching and accommodations, such as extra time on tests or having tests read aloud. [72] Another says it should describe the child's specific skill needs, to help teachers know where to start. [74] | If a student is diagnosed, the report recommends specially designed teaching and accommodations, such as extra time on tests or having tests read aloud. [72] The report should also describe the child's specific skill needs, to help teachers know where to start. [74] |
| The association also says a first diagnosis should be tentative. | The International Dyslexia Association says a first diagnosis should be tentative. |
| The authors of a 2026 paper on the 2025 definition of dyslexia say evaluators should also consider whether the child has had few chances to be taught, or is learning in a language that isn't their native one. | A 2026 paper on the 2025 definition of dyslexia recommends that evaluators also consider whether the child has had few chances to be taught, or is learning in a language that isn't their native one. |
| Understood says a school will "identify" a learning disability, not "diagnose" a condition. | A school will "identify" a learning disability, not "diagnose" a condition. |
| The association recommends an evaluation when a student's higher-level spoken language is average but learning to read and spell is very difficult. [74] ¶ Understood says families can get an evaluation at school for free, or have one done privately. [70] ¶ Understood's advice on school evaluations in general is to ask for a free one with a formal letter. For a child in private school, Understood suggests checking who pays, how requests work, and whether the school has to offer a free evaluation at all. [107] | An evaluation is also recommended when a student's higher-level spoken language is average but learning to read and spell is very difficult. [74] ¶ Families can get an evaluation at school for free, or have one done privately. [70] They can ask a school for a free evaluation by sending a formal letter. For a child in private school, they should check who pays, how requests work, and whether the school has to offer a free one at all. [107] |

### dyslexia-spectrum.html: 20 sentences

| Before | After |
| --- | --- |
| A 2007 fact sheet from the International Dyslexia Association says the effect on a person also depends on how well the teaching or extra help works. | A 2007 fact sheet adds that the effect on a person also depends on how well the teaching or extra help works. |
| The association describes skill in reading and spelling words as a continuum, a gradual range with no gaps. Practitioners, researchers and policymakers have to choose where to draw the line. [1c] Severe and less severe word-reading problems belong to the same range, say the authors of the paper behind the association's 2025 definition. [1b] | Skill in reading and spelling words is a continuum, a gradual range with no gaps, so practitioners, researchers and policymakers have to choose where to draw the line. [1c] Severe and less severe word-reading problems belong to the same range. [1b] |
| Two examples from Understood: [79] | Two examples: [79] |
| The International Dyslexia Association says difficulty with rhyming and with learning the alphabet is often seen in early childhood and the primary grades. [74] | Difficulty with rhyming and with learning the alphabet is often seen in early childhood and the primary grades. [74] |
| Understood's examples include: [79] | Examples include: [79] |
| The International Dyslexia Association says these are also often seen in early childhood and the primary grades: [74] | These are also often seen in early childhood and the primary grades: [74] |
| Understood says writing letters backwards is common in young children and isn't necessarily a sign of dyslexia. | Writing letters backwards is common in young children and isn't necessarily a sign of dyslexia. |
| Two examples from Understood: [79] | Two examples: [79] |
| The International Dyslexia Association says these are often seen: [74] | These are often seen: [74] |
| Understood has one list for tweens, teens and adults together. On it are reading assignments that take a very long time, and words that often won't come to mind. [79] | For tweens, teens and adults alike, signs can include reading assignments that take a very long time, and words that often won't come to mind. [79] |
| Understood says it is lifelong, so the signs would have been there in childhood. Its list for adults includes: [80] | It is lifelong, so the signs would have been there in childhood. In adults, they can include: [80] |
| The National Institute of Child Health and Human Development says dyslexia isn't the same in every person, but people who have it often struggle to sound words out and to understand words they see in print. [76] | Dyslexia isn't the same in every person, but people who have it often struggle to sound words out and to understand words they see in print. [76] |
| The International Dyslexia Association says it's a myth that people with dyslexia read backwards. | The idea that people with dyslexia read backwards is a myth. |
| The association's 2007 fact sheet also names two problems with reading: getting through longer assignments and understanding them, and being too slow to follow the meaning. [9] | People with dyslexia can also have trouble getting through longer reading assignments and understanding them, or read too slowly to follow the meaning. [9] |
| The same fact sheet also lists problems with: [9] | Dyslexia can also come with problems in: [9] |
| Understood says anyone can lose a word occasionally, and that people without dyslexia can have this problem too. | Anyone can lose a word occasionally, and people without dyslexia can have this problem too. |

### dyslexia.html: 24 sentences

| Before | After |
| --- | --- |
| The International Dyslexia Association calls dyslexia a specific learning disability. | Dyslexia is a specific learning disability. |
| In their 2026 paper on the International Dyslexia Association's current definition, Catts, Haynes and Joshi say some people propose that as many as one in five children have dyslexia, while many others estimate about 5–10% of students. [1b] | How common it is remains debated: some people propose that as many as one in five children have dyslexia, while many others estimate about 5–10% of students. [1b] |
| Understood lists trouble coming up with the right word among the most common signs of dyslexia. | Trouble coming up with the right word is common in dyslexia. |
| Examples from Understood: [79] | Examples: [79] |
| The International Dyslexia Association says these are frequently noted: [74] | These are often seen: [74] |
| Examples from Understood: [80] | Examples: [80] |
| An International Dyslexia Association article explains that the DSM-5, a medical manual used internationally, considers specific learning disorder a type of neurodevelopmental disorder. The article gives dyslexia as an example of specific learning disorder. [75] | The DSM-5, a medical manual used internationally, considers specific learning disorder a type of neurodevelopmental disorder. Dyslexia is an example of specific learning disorder. [75] |
| Catts, Haynes and Joshi report that a 2025 review listed at least 175 genes that may be tied to reading disabilities and to processes involved in reading. | A 2025 review, as described in a 2026 paper, listed at least 175 genes that may be tied to reading disabilities and to processes involved in reading. |
| The National Institute of Child Health and Human Development says specific differences in how the brain handles written words and text are behind most reading disorders. [76] | Specific differences in how the brain handles written words and text are behind most reading disorders. [76] |
| Catts, Haynes and Joshi say that in languages with alphabets, it has more influence than visual difficulties. | In languages with alphabets, it has more influence than visual difficulties. |
| The International Dyslexia Association says it is important, at any age, to identify dyslexia and teach to the person's needs. | It is important, at any age, to identify dyslexia and teach to the person's needs. |
| The association says an approach called Structured Literacy helps students with dyslexia. | The International Dyslexia Association says an approach called Structured Literacy helps students with dyslexia. |
| Understood says the problem in dyslexia is language, not vision. [83] The International Dyslexia Association says it is a myth that people with dyslexia "read backwards." [9] | The problem in dyslexia is language, not vision. [83] The idea that people with dyslexia read backwards is a myth. [9] |
| The authors say these may make reading take more visual effort, and that more research is needed. [85] | These may make reading take more visual effort, but more research is needed. [85] |
| The International Dyslexia Association says general intelligence "bears little relationship" to the nature of these reading and spelling difficulties. [1c] | General intelligence has little to do with the nature of these reading and spelling difficulties. [1c] |
| In 2012, an article from the same association called the science on that link "intriguing but scant." [87] | As of 2012, the evidence for a link was interesting but thin. [87] |
| The International Dyslexia Association says the difficulties vary by writing system. [1] | The difficulties do vary by writing system. [1] |
| Understood says spelling and writing may stay hard for kids with dyslexia even once they can read. [82] The International Dyslexia Association says learning and using spoken language is often hard early on, too, for children with dyslexia. | Spelling and writing may stay hard for kids with dyslexia even once they can read. [82] Learning and using spoken language is often hard early on, too, for children with dyslexia. [1c] |
| Organizing written and spoken language is another problem the association lists. [9] | Organizing written and spoken language can be another problem. [9] |
| The International Dyslexia Association says that at any age it is important to identify dyslexia and teach to the person's needs. It adds that help with language and literacy works particularly well before children start school and in their first years there. [1] | At any age, it is important to identify dyslexia and teach to the person's needs. Help with language and literacy works particularly well before children start school and in their first years there. [1] |

### executive-function.html: 8 sentences

| Before | After |
| --- | --- |
| Harvard's Center on the Developing Child uses a busy airport as a comparison. Air traffic control has to keep track of many planes at once. | Think of a busy airport, where air traffic control has to keep track of many planes at once. |
| Understood and the Harvard center both name three main areas. [13] [65] | The three main areas below are one way to group the skills. [13] [65] |
| Understood lists skills that depend on executive function. They include: [64] | These skills include: [64] |
| This is one study, and its authors say the thinking skills involved differ from one child with ADHD to another. [66] | This is one study, and it concluded that the thinking skills involved differ from one child with ADHD to another. [66] |
| Understood says trouble with executive function isn't a learning disability or a diagnosis, and that "executive function disorder" isn't a diagnosis either. | Trouble with executive function isn't a learning disability or a diagnosis, and "executive function disorder" isn't a diagnosis either. |
| Understood also says trouble with these skills tells you nothing bad about a person's intelligence or effort. | Trouble with these skills tells you nothing bad about a person's intelligence or effort. |

### index.html: 5 sentences

| Before | After |
| --- | --- |
| The website Understood says laziness and lack of motivation aren't the problem in ADHD, and that kids and adults with ADHD are often already trying their hardest to pay attention. [58] | Laziness and lack of motivation aren't the problem in ADHD. Kids and adults with ADHD are often already trying their hardest to pay attention. [58] |
| Understood also names a common myth about dyslexia: that the main sign is reading and writing letters backwards. | A common myth about dyslexia is that the main sign is reading and writing letters backwards. |
| The International Dyslexia Association calls it a myth that people with dyslexia "read backwards." [9] | The idea that people with dyslexia read backwards is a myth too. [9] |
| The National Institute of Child Health and Human Development says the number of people who might have learning disabilities is hard to estimate. | The number of people who might have learning disabilities is hard to estimate. |
| Understood says the problem in dyslexia is language, not vision. [83] | The problem in dyslexia is language, not vision. [83] |

### other-learning-differences.html: 1 sentences

| Before | After |
| --- | --- |
| The International Dyslexia Association calls it a specific learning disability. [48] | It is a specific learning disability. [48] |

### processing-speed.html: 2 sentences

| Before | After |
| --- | --- |
| They can get so anxious that they "freeze up," Understood says. [43] | They can get so anxious that they "freeze up." [43] |
| Understood suggests that teachers: [40] | Teachers can: [40] |

### sim-adhd.html: 9 sentences

| Before | After |
| --- | --- |
| With ADHD, the website Understood says, it is hard to direct your attention. | With ADHD, steering your attention is hard. |
| The CDC's list of ADHD symptoms includes being often easily distracted and often forgetful in daily activities. Having one or two symptoms on the list isn't enough for a diagnosis. [8] | The ADHD symptoms health care providers look for include being often easily distracted and often forgetful in daily activities. Having one or two of them isn't enough for a diagnosis. [8] |
| Understood says kids and adults with ADHD are often putting all the effort they have into paying attention. | Kids and adults with ADHD are often putting all the effort they have into paying attention. |
| Understood says that when the brain of someone with ADHD finds something stimulating, moving on to another thing can be hard. Understood links this to hyperfocus, which isn't an official symptom. [60] | When the brain of someone with ADHD finds something stimulating, moving on to another thing can be hard. This is linked to hyperfocus, which isn't an official symptom. [60] |
| The CDC also lists nine symptoms of hyperactivity and impulsivity, such as often talking too much and often having trouble waiting for a turn. [8] | There are also nine symptoms of hyperactivity and impulsivity, such as often talking too much and often having trouble waiting for a turn. [8] |
| In some adults, the National Institute of Mental Health says, symptoms become less severe and cause fewer problems. [55] | In some adults, symptoms become less severe and cause fewer problems. [55] |
| The authors of the 2019 study say the thinking skills involved aren't the same in every child who has it. [66] | The 2019 study concluded that the thinking skills involved aren't the same in every child who has it. [66] |

### sim-dyscalculia.html: 10 sentences

| Before | After |
| --- | --- |
| The website Understood says common signs of dyscalculia include trouble grasping quantities, remembering math facts, and holding on to numbers in the middle of a problem. [91] Its checklist for grade school also includes trouble recognizing math signs such as + and − and using them correctly. [94] | Common signs of dyscalculia include trouble grasping quantities, remembering math facts, and holding on to numbers in the middle of a problem. [91] In grade school, possible signs also include trouble recognizing math signs such as + and − and using them correctly. [94] |
| The authors of a 2019 article on the German clinical guideline say math problems take people with dyscalculia much longer than they take other people. [21] | Math problems take people with dyscalculia much longer than they take other people. [21] |
| Understood quotes researcher Daniel Ansari, PhD: "Struggling with math can lead to frustration, low self-esteem, and embarrassment." As Understood paraphrases him, he adds that kids who feel they are falling behind may begin to stay away from math. [91] | Having a hard time with math can leave someone frustrated or embarrassed, and thinking less of themselves. Kids who feel they are falling behind may begin to stay away from math. [91] |
| Understood also says that low intelligence, poor teaching and laziness aren't what cause the math challenges in dyscalculia. [91] | Laziness, low intelligence and poor teaching aren't what make math hard for people with dyscalculia. [91] |
| Understood says that with dyscalculia, math ideas are hard to follow and numbers are hard to use, even in basic skills such as knowing which amount is bigger. [91] | With dyscalculia, math ideas are hard to follow and numbers are hard to use, even in basic skills such as knowing which amount is bigger. [91] |
| Understood says kids with dyscalculia often have strong feelings about math, but that dyscalculia and math anxiety are two different things. [94] | Kids with dyscalculia often have strong feelings about math, but dyscalculia and math anxiety are two different things. [94] |
| Understood says adults who struggled with math as children, whether or not they were diagnosed, may still have trouble with everyday math, such as managing time and handling money. [91] | Adults who struggled with math as children, whether or not they were diagnosed, may still have trouble with everyday math, such as managing time and handling money. [91] |
| Understood calls dyscalculia lifelong, but says having it doesn't rule out learning to use numbers and do math. [91] | Dyscalculia is lifelong, but having it doesn't rule out learning to use numbers and do math. [91] |
| Understood says two people with dyscalculia may show different signs, and some have trouble with only part of math. [91] | Two people with dyscalculia may show different signs, and some have trouble with only part of math. [91] |

### sim-dyslexia.html: 16 sentences

| Before | After |
| --- | --- |
| The website Understood says that when kids often do either one, it may be a sign of trouble with decoding. Its list also includes very slow reading, and trouble understanding or remembering a text because each word takes so much work. | When kids often do either one, it may be a sign of trouble with decoding. Other possible signs are very slow reading, and trouble understanding or remembering a text because each word takes so much work. |
| Understood says kids can read slowly for many reasons. It doesn't always mean they have a reading difficulty, and it isn't about being less smart. [115] | Kids can read slowly for many reasons. Slow reading doesn't always mean they have a reading difficulty, and it isn't about being less smart. [115] |
| In a 2019 answer to a parent on Understood, Bob Cunningham says trouble with reading may go on even after a child has learned to read. For many kids with dyslexia, he says, reading is slower, more mechanical and less automatic. But he also says that kids with dyslexia can become strong readers, and may come to enjoy reading at some point. [114] | Trouble with reading may go on even after a child has learned to read. For many kids with dyslexia, reading is slower and less automatic, more like following steps. But kids with dyslexia can become strong readers, and may come to enjoy reading at some point. [114] |
| The International Dyslexia Association says dyslexia may also affect a person's well-being. Its examples include anxiety, low self-esteem and depression. It also says its definition doesn't mean that everyone with dyslexia has these problems or will have them. [1c] In a 2007 fact sheet, it said students with dyslexia often underestimate what they can do. [9] | Dyslexia may also affect a person's well-being. Examples include anxiety, low self-esteem and depression, but not everyone with dyslexia has these problems or will have them. [1c] A 2007 fact sheet adds that students with dyslexia often underestimate what they can do. [9] |
| Understood says the problem in dyslexia is language, not vision. [83] Two pediatricians writing on HealthyChildren.org in 2024 call it a common misbelief that dyslexia is a vision problem. [84] | The problem in dyslexia is language, not vision. [83] Thinking of it as a vision problem is a common mistake. [84] |
| Understood says adults with dyslexia may have to put far more time and effort into decoding. [80] | Adults with dyslexia may have to put far more time and effort into decoding. [80] |
| Everyone gets the same code, but Understood says different people with dyslexia have trouble with different things. [79] | Everyone gets the same code, but different people with dyslexia have trouble with different things. [79] |
| The International Dyslexia Association says children with dyslexia often have trouble with spoken language early on, and that other problems, such as with speed of processing, can come with dyslexia too. [1c] | Children with dyslexia often have trouble with spoken language early on, and other problems, such as with speed of processing, can come with dyslexia too. [1c] |

### simulations.html: 1 sentences

| Before | After |
| --- | --- |
| Understood says the problem in dyslexia is language, not vision. [83] | The problem in dyslexia is language, not vision. [83] |

### speech-language.html: 6 sentences

| Before | After |
| --- | --- |
| In a 2020 article that focuses mostly on the United States, Karla McGregor pointed to the "hidden nature" of DLD as one reason children with it often don't get support. [35] | In a 2020 article that focuses mostly on the United States, one researcher said that children with DLD often don't get support, partly because the disorder is hidden. [35] |
| Studies found DLD in 7.58% to 8.5% of 4- to 6-year-olds in the United Kingdom and China (Norbury et al., 2016; Wu et al., 2023), and in 6.4% of 10-year-olds in Australia (Calder et al., 2022). [34] | Studies from 2016 and 2023 found DLD in 7.58% to 8.5% of 4- to 6-year-olds in the United Kingdom and China. A 2022 study found it in 6.4% of 10-year-olds in Australia. [34] |
| One study (Adlof et al., 2017) found dyslexia in 54% of the children with DLD. | One 2017 study found dyslexia in 54% of the children with DLD. |
| The International Dyslexia Association explains that the Individuals with Disabilities Education Act (IDEA), a federal law, makes sure students with disabilities get a free appropriate public education that fits their individual needs. [103] | The Individuals with Disabilities Education Act (IDEA), a federal law, makes sure students with disabilities get a free appropriate public education that fits their individual needs. [103] |
| The American Speech-Language-Hearing Association's guidance for clinicians calls it "essential" to assess language skills early and keep checking them. [34] | The American Speech-Language-Hearing Association's guidance for clinicians calls it essential to assess language skills early and keep checking them. [34] |
| In one study (Adlof et al., 2017), 54% of children with developmental language disorder also had dyslexia. | In one 2017 study, 54% of children with developmental language disorder also had dyslexia. |

