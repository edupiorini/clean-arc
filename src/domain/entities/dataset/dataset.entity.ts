/**
 * 1. Struttura dei dati che rappresentano un Dataset
 *
 * 2. Le funzionlità che operano sui Dataset
 *  2.1 Creazione di un nuovo Dataset
 *  2.2 Validazione dei dati del Dataset
 *  2.3 Aggiornamento delle informazioni del Dataset
 */

import {
  AnnotationTypeModule,
  type AnnotationType,
} from "../../value-objects/annotation-type/annotation-type.vo";
import {
  DataSizeModule,
  type DataSize,
} from "../../value-objects/data-size/data-size.vo";
import {
  DatasetStatusModule,
  type DatasetStatus,
} from "../../value-objects/dataset-status/dataset-status.vo";
import { IdModule, type Id } from "../../value-objects/id/id.vo";
import type { User } from "../user/user.entity";

/**
 * Primitives Obsession -> soluzione? VO (Value Object)
 */
export type Dataset = Readonly<{
  id: Id;
  name: string;
  status: DatasetStatus;
  type: AnnotationType;
  totalOfImages: number;
  dataSize: DataSize;
  createdBy: User;
  createdAt: Date;
}>;

type NewDatasetParams = {
  id: Id;
  name: string;
  status: DatasetStatus;
  type: AnnotationType;
  totalOfImages: number;
  dataSize: DataSize;
  createdBy: User;
  createdAt?: Date;
};

function newDataset({
  id,
  createdBy,
  dataSize,
  name,
  status,
  totalOfImages,
  type,
  createdAt,
}: NewDatasetParams): Dataset {
  return {
    id,
    name,
    status,
    dataSize,
    totalOfImages,
    type,
    createdBy,
    createdAt: createdAt || new Date(),
  };
}

function validate(entity: Dataset): boolean {
  const { name, totalOfImages } = entity;

  if (name === "") {
    return false;
  }

  if (totalOfImages <= 0) {
    return false;
  }

  return true;
}
type CreateDatasetParams = {
  id?: Id;
  name: string;
  status: string;
  type: string;
  totalOfImages: number;
  dataSize: {
    size: number;
    sizeType: string;
  };
  createdBy: User;
};
function create({
  createdBy,
  dataSize,
  name,
  status,
  totalOfImages,
  type,
  id,
}: CreateDatasetParams): Dataset {
  const datasetId = id || IdModule.create();

  const createdDataset = newDataset({
    id: datasetId,
    createdBy,
    name,
    status: DatasetStatusModule.create(status),
    dataSize: DataSizeModule.create(dataSize.size, dataSize.sizeType),
    totalOfImages,
    type: AnnotationTypeModule.create(type),
  });

  if (!validate(createdDataset)) {
    throw new Error("Invalid dataset");
  }

  return createdDataset;
}
//Modulo per esportare l'entità Dataset e le sue funzionalità
export const DatasetModule = {
  create,
};
