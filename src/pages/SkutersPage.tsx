import React, { useEffect, useRef, useState } from "react";
import {
  useGetScooterByIdQuery,
  useGetScootersQuery,
} from "../services/api/skutersApi";
import ScooterCard from "../components/SkutersCard/SkutersCard";
import ScootersFilters from "../components/ScootersFilters/ScootersFilters";
import styles from "./skutersPage.module.scss";
import type { TScooters } from "../types";
import "react-loading-skeleton/dist/skeleton.css";
import SkutersCardSkeleton from "../components/SkutersCardSkeleton/SkutersCardSkeleton";

const SkutersPage = () => {
  const [filterId, setFilterId] = useState<string>("");
  const divStels = useRef<HTMLDivElement | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const cleanId = filterId.trim();

  // запрос всех скутеров
  const listScooters = useGetScootersQuery(
    { page: currentPage },
    { skip: false },
  );
  // console.log("listScooters", listScooters);

  // запрос одного по ид
  const scooterById = useGetScooterByIdQuery(cleanId, {
    skip: !cleanId,
  });

  // Объединяем данные и статусы
  const isLoading = listScooters.isLoading || scooterById.isLoading;
  const isError = listScooters.isError || scooterById.isError;
  const error = listScooters.error || scooterById.error;

  let scooters: TScooters = [];

  if (filterId.length > 0 && scooterById.data) {
    scooters = [scooterById.data];
  } else if (filterId.length === 0 && listScooters.data) {
    scooters = listScooters.data.data;
  }

  const isNextPage = !cleanId && !!listScooters.data?.next;
  const isFetchingNextPage = listScooters.isFetching;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        console.log("show!!!!!");

        if (first.isIntersecting && isNextPage && !isFetchingNextPage) {
          // setCurrentPage(currentPage + 1);
          setCurrentPage((prev) => prev + 1);
        }
      },
      { rootMargin: "0px 0px 200px 0px" }, // подгружаем чуть раньше, чем элемент коснётся низа экрана
    );

    if (divStels.current) {
      observer.observe(divStels.current);
    }

    return () => observer.disconnect();
  }, [isNextPage, isFetchingNextPage]);

  if (isError && error.status === 404) {
    return <div>Ошибка: Самокат не нашелся</div>;
  }

  return (
    <div className={styles["skuters-page"]}>
      <ScootersFilters onFilterChange={setFilterId} />
      <div className={styles["skuters-page__list"]}>
        {isLoading &&
          [1, 2, 3, 4, 5, 6, 7, 8].map((_) => <SkutersCardSkeleton />)}
        {!isLoading &&
          scooters?.map((scooter) => (
            <ScooterCard scooter={scooter} key={scooter.id} />
          ))}
        <div
          className={styles["skuters-page__stels"]}
          style={{ backgroundColor: "green", height: "50px" }}
          ref={divStels}
        ></div>
      </div>
    </div>
  );
};

export default SkutersPage;
