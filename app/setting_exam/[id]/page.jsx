"use client";
import {
  ActionIcon,
  Container,
  Flex,
  Grid,
  Image,
  Paper,
  Text,
  Button,
} from "@mantine/core";
import React, { useState } from "react";


const data = [
  // Bu yerda 20 ta savol bo'lishi kerak, misol uchun 3 ta keltirdim
  {
    quiz: "Haydovchi o‘z harakati yo‘nalishidan qatiy nazar kimga transport vositasini taqdim etishi kerak?",
    answers: ["1 Qizil", "Sariq", "Yashil", "Oq"],
    correct: "Yashil",
    img: "https://ptest.uz/assets/default-DxeeSy6S.jpg",
  },
  {
    quiz: "Mazkur yo‘l belgisi nimani bildiradi?",
    answers: ["2 Qizil", "Sariq", "Yashil", "Oq"],
    correct: "Yashil",
    img: "https://ptest.uz/media/847e00ed-caa5-4b5a-92b0-269dd0ad3e74.webp",
  },
  {
    quiz: "Ushbu yo‘l belgisi nima haqida ogohlantiradi?",
    answers: ["3 Qizil", "Sariq", "Yashil", "Oq"],
    correct: "Yashil",
    img: "https://i.ytimg.com/vi/sO4XKfYweMk/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGEkgZSgyMA8=&rs=AOn4CLAaqKIPP-NSowiCRTJFn0ZqIlUCjw",
  },
  {
    quiz: "Ushbu yo‘l belgisi nima haqida ogohlantiradi?",
    answers: ["3 Qizil", "Sariq", "Yashil", "Oq"],
    correct: "Yashil",
    img: "https://i.ytimg.com/vi/sO4XKfYweMk/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGEkgZSgyMA8=&rs=AOn4CLAaqKIPP-NSowiCRTJFn0ZqIlUCjw",
  },{
    quiz: "Ushbu yo‘l belgisi nima haqida ogohlantiradi?",
    answers: ["3 Qizil", "Sariq", "Yashil", "Oq"],
    correct: "Yashil",
    img: "https://i.ytimg.com/vi/sO4XKfYweMk/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGEkgZSgyMA8=&rs=AOn4CLAaqKIPP-NSowiCRTJFn0ZqIlUCjw",
  },{
    quiz: "Ushbu yo‘l belgisi nima haqida ogohlantiradi?",
    answers: ["3 Qizil", "Sariq", "Yashil", "Oq"],
    correct: "Yashil",
    img: "https://i.ytimg.com/vi/sO4XKfYweMk/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGEkgZSgyMA8=&rs=AOn4CLAaqKIPP-NSowiCRTJFn0ZqIlUCjw",
  },{
    quiz: "Ushbu yo‘l belgisi nima haqida ogohlantiradi?",
    answers: ["3 Qizil", "Sariq", "Yashil", "Oq"],
    correct: "Yashil",
    img: "https://i.ytimg.com/vi/sO4XKfYweMk/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGEkgZSgyMA8=&rs=AOn4CLAaqKIPP-NSowiCRTJFn0ZqIlUCjw",
  },{
    quiz: "Ushbu yo‘l belgisi nima haqida ogohlantiradi?",
    answers: ["3 Qizil", "Sariq", "Yashil", "Oq"],
    correct: "Yashil",
    img: "https://i.ytimg.com/vi/sO4XKfYweMk/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGEkgZSgyMA8=&rs=AOn4CLAaqKIPP-NSowiCRTJFn0ZqIlUCjw",
  },{
    quiz: "Ushbu yo‘l belgisi nima haqida ogohlantiradi?",
    answers: ["3 Qizil", "Sariq", "Yashil", "Oq"],
    correct: "Yashil",
    img: "https://i.ytimg.com/vi/sO4XKfYweMk/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGEkgZSgyMA8=&rs=AOn4CLAaqKIPP-NSowiCRTJFn0ZqIlUCjw",
  },{
    quiz: "Ushbu yo‘l belgisi nima haqida ogohlantiradi?",
    answers: ["3 Qizil", "Sariq", "Yashil", "Oq"],
    correct: "Yashil",
    img: "https://i.ytimg.com/vi/sO4XKfYweMk/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGEkgZSgyMA8=&rs=AOn4CLAaqKIPP-NSowiCRTJFn0ZqIlUCjw",
  },{
    quiz: "Ushbu yo‘l belgisi nima haqida ogohlantiradi?",
    answers: ["3 Qizil", "Sariq", "Yashil", "Oq"],
    correct: "Yashil",
    img: "https://i.ytimg.com/vi/sO4XKfYweMk/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGEkgZSgyMA8=&rs=AOn4CLAaqKIPP-NSowiCRTJFn0ZqIlUCjw",
  },{
    quiz: "Ushbu yo‘l belgisi nima haqida ogohlantiradi?",
    answers: ["3 Qizil", "Sariq", "Yashil", "Oq"],
    correct: "Yashil",
    img: "https://i.ytimg.com/vi/sO4XKfYweMk/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGEkgZSgyMA8=&rs=AOn4CLAaqKIPP-NSowiCRTJFn0ZqIlUCjw",
  },{
    quiz: "Ushbu yo‘l belgisi nima haqida ogohlantiradi?",
    answers: ["3 Qizil", "Sariq", "Yashil", "Oq"],
    correct: "Yashil",
    img: "https://i.ytimg.com/vi/sO4XKfYweMk/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGEkgZSgyMA8=&rs=AOn4CLAaqKIPP-NSowiCRTJFn0ZqIlUCjw",
  },{
    quiz: "Ushbu yo‘l belgisi nima haqida ogohlantiradi?",
    answers: ["3 Qizil", "Sariq", "Yashil", "Oq"],
    correct: "Yashil",
    img: "https://i.ytimg.com/vi/sO4XKfYweMk/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGEkgZSgyMA8=&rs=AOn4CLAaqKIPP-NSowiCRTJFn0ZqIlUCjw",
  },{
    quiz: "Ushbu yo‘l belgisi nima haqida ogohlantiradi?",
    answers: ["3 Qizil", "Sariq", "Yashil", "Oq"],
    correct: "Yashil",
    img: "https://i.ytimg.com/vi/sO4XKfYweMk/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGEkgZSgyMA8=&rs=AOn4CLAaqKIPP-NSowiCRTJFn0ZqIlUCjw",
  },{
    quiz: "Ushbu yo‘l belgisi nima haqida ogohlantiradi?",
    answers: ["3 Qizil", "Sariq", "Yashil", "Oq"],
    correct: "Yashil",
    img: "https://i.ytimg.com/vi/sO4XKfYweMk/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGEkgZSgyMA8=&rs=AOn4CLAaqKIPP-NSowiCRTJFn0ZqIlUCjw",
  },{
    quiz: "Ushbu yo‘l belgisi nima haqida ogohlantiradi?",
    answers: ["3 Qizil", "Sariq", "Yashil", "Oq"],
    correct: "Yashil",
    img: "https://i.ytimg.com/vi/sO4XKfYweMk/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGEkgZSgyMA8=&rs=AOn4CLAaqKIPP-NSowiCRTJFn0ZqIlUCjw",
  },{
    quiz: "Ushbu yo‘l belgisi nima haqida ogohlantiradi?",
    answers: ["3 Qizil", "Sariq", "Yashil", "Oq"],
    correct: "Yashil",
    img: "https://i.ytimg.com/vi/sO4XKfYweMk/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGEkgZSgyMA8=&rs=AOn4CLAaqKIPP-NSowiCRTJFn0ZqIlUCjw",
  },{
    quiz: "Ushbu yo‘l belgisi nima haqida ogohlantiradi?",
    answers: ["3 Qizil", "Sariq", "Yashil", "Oq"],
    correct: "Yashil",
    img: "https://i.ytimg.com/vi/sO4XKfYweMk/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGEkgZSgyMA8=&rs=AOn4CLAaqKIPP-NSowiCRTJFn0ZqIlUCjw",
  },{
    quiz: "Ushbu yo‘l belgisi nima haqida ogohlantiradi?",
    answers: ["3 Qizil", "Sariq", "Yashil", "Oq"],
    correct: "Yashil",
    img: "https://i.ytimg.com/vi/sO4XKfYweMk/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGEkgZSgyMA8=&rs=AOn4CLAaqKIPP-NSowiCRTJFn0ZqIlUCjw",
  },
  // 20 ta savol qo'shing shu formatda
];


const page = () => {
  const [choose, setChoose] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answerStatus, setAnswerStatus] = useState({}); // { questionIndex: "correct" | "incorrect" }
  const [showResult, setShowResult] = useState(false);


  const handleAnswerClick = (item) => {
    if (selectedAnswer !== null || showResult) return;


    setSelectedAnswer(item);


    const isCorrect = item === data[choose].correct;
    setAnswerStatus((prev) => {
      const newStatus = {
        ...prev,
        [choose]: isCorrect ? "correct" : "incorrect",
      };


      const incorrectCount = Object.values(newStatus).filter(
        (status) => status === "incorrect"
      ).length;


      if (incorrectCount >= 3) {
        setShowResult(true);
      }


      return newStatus;
    });


    setTimeout(() => {
      if (!showResult) {
        setSelectedAnswer(null);
        if (choose < data.length - 1) {
          setChoose(choose + 1);
        } else {
          setShowResult(true);
        }
      }
    }, 1000);
  };


  const correctCount = Object.values(answerStatus).filter(
    (status) => status === "correct"
  ).length;


  const incorrectCount = Object.values(answerStatus).filter(
    (status) => status === "incorrect"
  ).length;


  return (
    <Container fluid mt="sm">
      {!showResult ? (
        <>
          <Paper p="sm">
            <Text size="xl" p="sm" ta="center">
              {data[choose].quiz}
            </Text>
          </Paper>


          <Container fluid mt="sm">
            <Grid gutter="xs">
              <Grid.Col span={{ base: 12, md: 6, lg: 4 }}>
                {data[choose].answers.map((item, i) => {
                  const isCorrect = item === data[choose].correct;
                  const isSelected = selectedAnswer === item;


                  let bgColor = "";
                  if (selectedAnswer !== null) {
                    if (isSelected) {
                      bgColor = isCorrect ? "green" : "red";
                    } else if (isCorrect) {
                      bgColor = "green";
                    }
                  }


                  return (
                    <Paper
                      key={i}
                      withBorder
                      radius="xs"
                      mb="md"
                      p="4"
                      style={{ backgroundColor: bgColor, cursor: "pointer" }}
                      onClick={() => handleAnswerClick(item)}
                    >
                      <Flex gap="xs" align="center">
                        <ActionIcon radius="xs" size="lg">
                          {i + 1}
                        </ActionIcon>
                        <Text>{item}</Text>
                      </Flex>
                    </Paper>
                  );
                })}
              </Grid.Col>


              <Grid.Col span={{ base: 12, md: 6, lg: 6 }}>
                <Image h={500} fit="contain" src={data[choose].img} />
              </Grid.Col>


              <Grid.Col mt="md" span={{ base: 12 }}>
                <Flex gap="xs" justify="center">
                  {data.map((_, i) => {
                    let color = "dark";
                    if (i === choose) {
                      color = "blue";
                    } else if (answerStatus[i] === "correct") {
                      color = "green";
                    } else if (answerStatus[i] === "incorrect") {
                      color = "red";
                    }


                    return (
                      <ActionIcon
                        key={i}
                        size="md"
                        color={color}
                        radius="xs"
                        onClick={() => {
                          setChoose(i);
                          setSelectedAnswer(null);
                        }}
                        style={{ cursor: "pointer" }}
                      >
                        {i + 1}
                      </ActionIcon>
                    );
                  })}
                </Flex>
              </Grid.Col>
            </Grid>
          </Container>
        </>
      ) : (
        <Paper p="md" mt="md" withBorder>
          <Text size="xl" ta="center" mb="md">
            Test yakunlandi!
          </Text>
          <Text size="lg" ta="center" mb="md">
            To‘g‘ri javoblar soni: {correctCount} / {data.length}
          </Text>
          <Text size="lg" ta="center" color={incorrectCount >= 3 ? "red" : "green"}>
            {incorrectCount >= 3
              ? "Imtihonda yiqildingiz."
              : "Imtihondan o‘tdingiz, tabriklaymiz!"}
          </Text>
          <Flex justify="center" mt="lg">
            <Button
              onClick={() => {
                setChoose(0);
                setAnswerStatus({});
                setSelectedAnswer(null);
                setShowResult(false);
              }}
            >
              Testni qayta boshlash
            </Button>
          </Flex>
        </Paper>
      )}
    </Container>
  );
};


export default page;